import os,sys,json,urllib.request,urllib.error
url,q,model=sys.argv[1],sys.argv[2],sys.argv[3]
body={"contents":[{"parts":[{"fileData":{"fileUri":url,"mimeType":"video/*"}},{"text":q}]}]}
r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",data=json.dumps(body).encode(),headers={"x-goog-api-key":os.environ["GEMINI_API_KEY"],"Content-Type":"application/json"})
try:d=json.load(urllib.request.urlopen(r,timeout=600))
except urllib.error.HTTPError as e:print("ERR",e.code,e.read().decode()[:400]);sys.exit(1)
print("".join(p.get("text","") for p in d["candidates"][0]["content"]["parts"]))
