from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
  CORSMiddleware,
  allow_origins = ["*"], #which addresses are allowed to visit or communicate with backend
  allow_methods = ["*"], #which methods like GET,POST etc 
  allow_headers = ["*"]  #which headers(header is like envelop) to allow 
)

class InputData(BaseModel):
  vi:float
  a:float
  t:float


@app.post('/calculate')
def calculate(data:InputData):
  t = data.t
  result = []
  for sec in range(int(t)+1):
    #cal velocity
    vf = data.vi + data.a * sec
    #cal displacement
    d = data.vi * sec + 0.5 * data.a * sec * sec 
    one_sec_data = {'velocity':vf , 'displacement':d ,'acceleration':data.a, 'time':sec}
    result.append(one_sec_data)
  return {'data':result}
