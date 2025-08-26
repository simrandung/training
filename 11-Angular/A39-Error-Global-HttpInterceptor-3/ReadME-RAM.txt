goto powershell :
mkdir src/app/interceptors
// error-interceptor.ts
\src\app> mkdir interceptors
src\app> cd interceptors

src\app\interceptors> type nul > error-interceptor.ts
  showing error but create file 


Final Ouput is :
if we click  : "Load Users"
It hits an invalid API
The interceptor catches the error
An alert message is shown globally
The component does not need local error logic  
