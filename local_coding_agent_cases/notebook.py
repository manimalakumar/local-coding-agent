"""Jupyter plumbing only: own stdio lifetime in one task; render public events."""
import asyncio
import html
import json
from pathlib import Path
from IPython.display import HTML,display


def details(title,value):
    text=value if isinstance(value,str) else json.dumps(value,indent=2,ensure_ascii=False)
    display(HTML('<details><summary>'+html.escape(title)+'</summary><pre style="white-space:pre-wrap;max-height:480px;overflow:auto">'+html.escape(text)+'</pre></details>'))


def tool_json(result):
    if result.isError:
        raise RuntimeError('\n'.join(c.text for c in result.content if c.type=='text'))
    if result.structuredContent is not None:return result.structuredContent
    return json.loads(next(c.text for c in result.content if c.type=='text'))


def event_html(label,event):
    """Readable messages plus the unmodified provider body for inspection."""
    pre=lambda value:'<pre style="white-space:pre-wrap;max-height:400px;overflow:auto">'+html.escape(value)+'</pre>'
    if event['event']=='model_request':
        body=event['body']
        content=pre(json.dumps({k:v for k,v in body.items() if k!='messages'},indent=2))
        for message in body['messages']:
            text=message.get('content','')
            if not isinstance(text,str):text=json.dumps(text,indent=2)
            content+='<h4>'+html.escape(message.get('role','message'))+'</h4>'+pre(text)
        content+='<details><summary>Raw provider body and request metadata</summary>'+pre(json.dumps(event,indent=2))+'</details>'
    elif event['event']=='public_response':
        content=''.join(pre(choice.get('content','')) for choice in event['choices'])
        content+='<details><summary>Response metadata</summary>'+pre(json.dumps(event,indent=2))+'</details>'
    else:content=pre(json.dumps(event,indent=2,ensure_ascii=False))
    return '<details><summary>'+html.escape(label)+'</summary>'+content+'</details>'


class MCPConnection:
    """The notebook receives the real SDK ClientSession, not a fake tool facade."""
    def __init__(self,parameters,on_event):
        self.parameters=parameters;self.on_event=on_event;self.session=None

    async def connect(self):
        self.ready=asyncio.get_running_loop().create_future();self.stop=asyncio.Event()
        self.task=asyncio.create_task(self._serve())
        return await asyncio.wait_for(asyncio.shield(self.ready),30)

    async def _serve(self):
        from mcp import ClientSession
        from mcp.client.stdio import stdio_client
        async def logging_callback(message):
            data=message.data
            if isinstance(data,str):data=json.loads(data)
            self.on_event(data)
        try:
            async with stdio_client(self.parameters) as (reader,writer):
                async with ClientSession(reader,writer,logging_callback=logging_callback) as session:
                    self.initialization=await session.initialize()
                    self.session=session;self.ready.set_result(session)
                    await self.stop.wait()
        except BaseException as exc:
            if not self.ready.done():self.ready.set_exception(exc)
            else:raise

    async def close(self):
        self.stop.set();await self.task


class PublicEvents:
    def __init__(self,path):
        import ipywidgets as widgets
        self.path=Path(path);self.path.parent.mkdir(parents=True,exist_ok=True)
        self.events=[];self.widgets=widgets;self.panels={};self.groups={};self.live_handles={}

    def view(self,role):
        if role not in self.panels:
            self.panels[role]=self.widgets.Accordion(children=())
            self.live_handles[role]=display(HTML('Waiting for current '+html.escape(role)+' events.'),display_id=True)
        return self.panels[role]

    def snapshot(self, role):
        """Save this connection's actual public events as frontend-independent HTML."""
        selected = [event for event in self.events if event.get('role') == role or
                    (role == 'verification' and event.get('event') == 'independent_verification_start')]
        content = ''
        for event in selected:
            label = ' · '.join(str(event[key]) for key in ['role', 'session_id', 'call', 'event']
                               if event.get(key) is not None)
            content += event_html(label, event)
        display(HTML('<details><summary>Saved public trace: ' + html.escape(role) +
                     ' · ' + str(len(selected)) + ' events from this invocation</summary>' +
                     content + '</details>'))

    def __call__(self,event):
        self.events.append(event)
        with self.path.open('a') as stream:stream.write(json.dumps(event)+'\n')
        visible={'agent_launch','policy_checks','model_call_start','model_request','model_response',
                 'public_response','command_start','command_result','file_write','model_error',
                 'progress_warning','progress_stop','development_result','action_format_error','context_check','context_compaction','trace_error','session_end','independent_verification_start','harness_error','harness_warning','file_read'}
        if event.get('event') in visible:
            label=' · '.join(('call '+str(event[k]) if k=='call' else str(event[k]))
                             for k in ['role','session_id','call','event'] if event.get(k) is not None)
            if event['event']=='command_result':label+=' · exit '+str(event.get('exit_code'))
            if event['event']=='command_start':label+=' · '+' '.join(map(str,event.get('command',[])))[:140]
            if event['event']=='model_request':label+=' · '+str(len(event.get('body',{}).get('messages',[])))+' messages'
            if event['event']=='model_response':label+=' · output tokens '+str(event.get('usage',{}).get('completion_tokens'))
            if event['event']=='file_read' or event['event']=='file_write':label+=' · '+event.get('path','')
            role=event.get('role','verification');key=(role,event.get('session_id'),event.get('call',0))
            panel=self.view(role)
            if key not in self.groups:
                group=self.widgets.VBox(children=());index=len(panel.children)
                panel.children=(*panel.children,group);self.groups[key]=(group,index)
                panel.selected_index=index
            group,index=self.groups[key]
            item=self.widgets.HTML(event_html(label,event))
            group.children=(*group.children,item)
            panel.set_title(index,f"{role} · call {event.get('call',0)} · {event['event']}")
            content=''.join(event_html(' · '.join(str(e.get(k,'')) for k in ['role','session_id','call','event']),e)
                            for e in self.events if e.get('role','verification')==role and e.get('event') in visible)
            handle=self.live_handles.get(role)
            if handle is not None:
                handle.update(HTML('<details><summary>Current '+html.escape(role)+' public events</summary>'+content+'</details>'))
