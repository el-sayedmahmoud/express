part 1 
1)  What is the Node.js EventLoop?

- The Event Loop decides when callbacks can be executed, while the Main Thread actually executes them


2)  What is Libuv and What Role Does It Play in Node.js?

 - libuv is a cross-platform C library used by Node.js
 - libuv helps Node.js manage these asynchronous operations


 3)  How Does Node.js Handle Asynchronous Operations Under the Hood?
  
  - Node.js handles asynchronous operations using ( libuv, the Event Loop, and the Thread Pool )
   
 
 4)  What is the Difference Between the CallStack,EventQueue,and EventLoop in Node.js? 
   
   - Call Stack: A data structure that manages function execution , executes synchronous JavaScript code

   - Event Queue:Stores callbacks that are ready to be executed

   - Event Loop:Checks when the Call Stack is empty & allows callbacks to be executed by Main Thread



5)  What is the Node.js Thread Pool and How to Set the Thread Pool Size?

  - The Thread Pool is a group of background threads provided by libuv , it executes certain operations that would otherwise require blocking work

  - The default size is 4 threads , to set size (UV_THREADPOOL_SIZE=  )


6)  How Does Node.js Handle Blocking and Non-Blocking Code Execution?


- Blocking : Blocks the Main Thread until the operation finishes. (synchronously)

- Non-Blocking : Allows the Main Thread to continue executing other code (asynchronously)