<style>
.hr-flow{--line:#dbe4ef;color:#1e324a;font-size:14px;margin-top:24px}
.hr-flow h1{font-size:26px;font-weight:750;letter-spacing:-.6px}
.hr-flow h2{font-weight:700;font-size:17px;margin-bottom:14px}
.hr-flow .split{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(300px,1fr);align-items:start;gap:20px;margin-top:20px}
.hr-flow .panel{background:white;border:1px solid var(--line);border-radius:14px;padding:20px;margin-bottom:16px;overflow-wrap:anywhere}
.hr-flow label{display:block;font-weight:600;margin:12px 0}
.hr-flow :is(input:not([type=checkbox]),select,textarea){display:block;width:100%;min-height:42px;border:1px solid #becbd9;border-radius:8px;padding:8px;background:white;font-weight:400;margin-top:5px}
.hr-flow :user-invalid{outline:2px solid #b42318}
.hr-flow button,.hr-flow .cta{display:inline-block;padding:11px 16px;border-radius:8px;background:#214dcc;color:white;font-weight:600;cursor:pointer}
.hr-flow button.danger{background:#a02d28}
.hr-flow button.secondary{background:#edf3ff;color:#164399}
.hr-flow .workflow-date{position:relative;margin-top:12px}
.hr-flow .workflow-date label{margin:0}
.hr-flow .workflow-date input[type=text]{padding-right:48px}
.hr-flow .workflow-date span{position:absolute;right:1px;bottom:1px}
.hr-flow .workflow-date input[type=date]{position:absolute;inset:0;opacity:0;pointer-events:none;margin:0}
.hr-flow .workflow-date button{display:grid;place-items:center;width:42px;height:40px;padding:0;background:white;color:#214dcc}
.hr-flow .workflow-date button:hover{background:#edf3ff}
.hr-flow .line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 0;border-top:1px solid var(--line);flex-wrap:wrap}
.hr-flow small{display:block;color:#53677e;font-size:13px;margin:4px 0}
.hr-flow .badge{font-weight:600;font-size:12px;color:#164399;background:#edf3ff;padding:5px 10px;border-radius:20px}
.hr-flow .note{padding:12px 16px;background:#fff3d6;color:#74410b;border-radius:9px;margin:12px 0}
.hr-flow a:not(.cta){color:#214dcc;font-weight:600}
.hr-flow .line:hover{background:#f6f9fe}
@media(max-width:800px){.hr-flow .split{grid-template-columns:minmax(0,1fr)}}
</style>
