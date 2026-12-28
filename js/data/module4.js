(function () {
  window.COURSE_DATA = window.COURSE_DATA || {};
  window.COURSE_DATA.module4 = {
    id: "module4",
    title: "Module 4 — Functions and Recursion",
    shortTitle: "Module 4",
    description: "Design structured programs with functions, parameters, arrays, library functions, and recursion.",
    status: "complete",
    chapters: [
      {
        id: "function-fundamentals",
        title: "Function fundamentals",
        topics: [
          {
            id: "function-basics",
            title: "What is a function?",
            summary: "A function is a named block of C statements that performs one clear task.",
            learningGoals: [
              "Explain a function in simple words.",
              "Identify the return type, name, parameters, and body.",
              "Read a complete C program that calls a function."
            ],
            explanation: [
              "A function is a self-contained block of C code that performs one task. It lets a program reuse the same work without copying the same statements many times.",
              "Every C program has at least one function named main(). Other functions can be declared, called, and defined to organize a larger program.",
              "A function may receive values, perform work, and return one value. A function with return type void does not return a value."
            ],
            analogy: "A function is like hiring someone to service your bike. You tell them what the bike is, they do the work, and they may return the repaired bike to you.",
            keyPoints: [
              "A function has a header and a body.",
              "A function call transfers control to the function.",
              "The function body contains statements and optional local variables.",
              "A non-void function returns one value."
            ],
            syntax: {
              format: "return_type function_name(parameter_list) { statements; return value; }",
              parts: [
                { label: "return_type", description: "The data type returned by the function, or void." },
                { label: "function_name", description: "A valid C name that identifies the function." },
                { label: "parameter_list", description: "Inputs accepted by the function; use void when there are none." },
                { label: "body", description: "Statements inside braces that perform the task." },
                { label: "return", description: "Sends one value back when the return type is not void." }
              ]
            },
            example: {
              title: "A function that adds two integers",
              code: `#include <stdio.h>

int add(int a, int b);

int main(void)
{
    int x = 8;
    int y = 5;
    int sum = add(x, y);
    printf("Sum = %d\\n", sum);
    return 0;
}

int add(int a, int b)
{
    return a + b;
}`,
              lineExplanations: [
                "Include the standard input/output declarations.",
                "A blank line separates the include from the declarations.",
                "Declare add before main so the compiler knows its name, parameters, and return type.",
                "A blank line separates declarations from main.",
                "Start the main function.",
                "Open the main function body.",
                "Create an integer variable x.",
                "Create an integer variable y.",
                "Call add with copies of x and y; store the returned value in sum.",
                "Print the returned sum.",
                "Return 0 to show successful completion.",
                "Close main.",
                "A blank line separates functions.",
                "Define add with two integer parameters.",
                "Open the add function body.",
                "Return the sum of the two parameter values.",
                "Close add."
              ],
              output: `Sum = 13`
            },
            diagram: {
              type: "flow",
              nodes: ["main()", "call add(x, y)", "add returns 13", "main prints sum"]
            },
            mistakes: [
              "Calling a function before declaring or defining it.",
              "Using a different number or type of arguments from the prototype.",
              "Forgetting to return a value from a non-void function.",
              "Using void main() instead of int main(void)."
            ],
            understanding: [
              "I can explain why functions reduce repeated code.",
              "I can identify the function header and body.",
              "I can read a function call and its returned value."
            ],
            miniQuiz: [
              {
                question: "Which function is present in every C program?",
                options: ["main()", "add()", "printf()", "return()"],
                answer: 0,
                explanation: "Every C program starts execution in main()."
              },
              {
                question: "What does a void function return?",
                options: ["One integer", "One character", "No value", "An array"],
                answer: 2,
                explanation: "The return type void means the function does not return a value."
              },
              {
                question: "Which statement sends a value back from a function?",
                options: ["call", "return", "printf", "break"],
                answer: 1,
                explanation: "A return statement sends one value back to the caller."
              }
            ]
          },
          {
            id: "function-aspects",
            title: "Declaration, call, and definition",
            summary: "A C function has three connected aspects: declaration, call, and definition.",
            learningGoals: [
              "Separate a function declaration from a definition.",
              "Explain the role of a function call.",
              "Match actual arguments with formal parameters."
            ],
            explanation: [
              "A function declaration tells the compiler the function name, parameter types, and return type. It is often called a prototype.",
              "A function call transfers control to the function and supplies actual arguments.",
              "A function definition contains the actual statements that perform the task. The parameters in the definition are formal parameters.",
              "The number, order, and types of actual arguments must match the formal parameters."
            ],
            analogy: "A declaration is a job advertisement, a call is hiring the worker for one task, and a definition is the worker's complete instructions.",
            keyPoints: [
              "Declaration: tells the compiler what the function looks like.",
              "Call: uses the function and supplies actual arguments.",
              "Definition: contains the real statements.",
              "Actual arguments are in the call; formal parameters are in the definition."
            ],
            syntax: {
              format: "return_type name(type parameter);  // declaration\nname(value);                       // call\nreturn_type name(type parameter) { ... }  // definition",
              parts: [
                { label: "prototype", description: "A declaration ending with a semicolon." },
                { label: "actual arguments", description: "Values or expressions passed in the call." },
                { label: "formal parameters", description: "Names that receive copied values in the definition." }
              ]
            },
            example: {
              title: "Declaration, call, and definition of square",
              code: `#include <stdio.h>

int square(int n);

int main(void)
{
    int result = square(6);
    printf("%d\\n", result);
    return 0;
}

int square(int n)
{
    return n * n;
}`,
              lineExplanations: [
                "Include stdio.h for printf.",
                "A blank line.",
                "Declare square: it accepts one int and returns one int.",
                "A blank line.",
                "Start main.",
                "Open main.",
                "Call square with actual argument 6; store the result.",
                "Print the result.",
                "Return 0.",
                "Close main.",
                "A blank line.",
                "Define square with formal parameter n.",
                "Open the function body.",
                "Return n multiplied by n.",
                "Close square."
              ],
              output: `36`
            },
            diagram: {
              type: "flow",
              nodes: ["Prototype", "main() call", "Formal parameter receives 6", "square returns 36"]
            },
            mistakes: [
              "Writing a prototype without a semicolon.",
              "Changing the parameter order or type between prototype and definition.",
              "Calling a function with fewer arguments than its parameter list.",
              "Confusing actual arguments with formal parameters."
            ],
            understanding: [
              "I can point to the prototype, call, and definition.",
              "I know which values are actual arguments.",
              "I know which names are formal parameters."
            ],
            miniQuiz: [
              {
                question: "Which line is a function declaration?",
                options: ["int square(int n);", "int square(int n) {", "square(6);", "return n * n;"],
                answer: 0,
                explanation: "A declaration ends with a semicolon and has no function body."
              },
              {
                question: "In square(6), what is 6?",
                options: ["A formal parameter", "An actual argument", "A prototype", "A return type"],
                answer: 1,
                explanation: "The value supplied in a function call is an actual argument."
              },
              {
                question: "Where is the function body?",
                options: ["In the prototype", "In the call", "In the definition", "In main only"],
                answer: 2,
                explanation: "The definition contains the function body and statements."
              }
            ]
          }
        ]
      },
      {
        id: "categories-parameters",
        title: "Categories and parameters",
        topics: [
          {
            id: "function-categories",
            title: "Four categories of functions",
            summary: "Functions are grouped by whether they take arguments and whether they return a value.",
            learningGoals: [
              "Name the four function categories.",
              "Choose the correct category for a task.",
              "Read a program with arguments and a return value."
            ],
            explanation: [
              "A function may take no arguments or arguments. It may also return no value or one value.",
              "These two choices create four categories: no arguments/no return, no arguments/with return, with arguments/no return, and with arguments/with return.",
              "The category describes communication between the calling function and the called function."
            ],
            analogy: "A function can be a self-service task, a result-only task, a task that needs instructions, or a task that needs instructions and returns a result.",
            keyPoints: [
              "void with no parameters: void task(void)",
              "No arguments with return: int get_value(void)",
              "Arguments with no return: void show(int n)",
              "Arguments with return: int add(int a, int b)"
            ],
            syntax: {
              format: "void task(void);             // no arguments, no return\nint get_value(void);         // no arguments, return\nvoid show(int n);            // arguments, no return\nint add(int a, int b);       // arguments, return",
              parts: [
                { label: "void", description: "No value is returned." },
                { label: "void parameter list", description: "The function accepts no arguments." },
                { label: "return type", description: "The data type of the value returned." }
              ]
            },
            example: {
              title: "A function with arguments and a return value",
              code: `#include <stdio.h>

int add(int a, int b);

int main(void)
{
    int total = add(7, 4);
    printf("Total = %d\\n", total);
    return 0;
}

int add(int a, int b)
{
    return a + b;
}`,
              lineExplanations: [
                "Include stdio.h.",
                "A blank line.",
                "Declare add.",
                "A blank line.",
                "Start main.",
                "Open main.",
                "Pass 7 and 4 and store the returned value.",
                "Print total.",
                "Return 0.",
                "Close main.",
                "A blank line.",
                "Define add.",
                "Open the body.",
                "Return the sum.",
                "Close add."
              ],
              output: `Total = 11`
            },
            diagram: {
              type: "flow",
              nodes: ["Arguments?", "Return value?", "Choose one of four categories"]
            },
            mistakes: [
              "Using empty parentheses when a function takes no parameters; use void for clear C syntax.",
              "Using a return statement in a void function to return a value.",
              "Forgetting that a function can return only one value.",
              "Mixing actual arguments with the function's formal parameter names."
            ],
            understanding: [
              "I can identify all four categories.",
              "I can choose a return type for a task.",
              "I can explain when a function needs arguments."
            ],
            miniQuiz: [
              {
                question: "Which category has arguments but no return value?",
                options: ["void show(int n)", "int get(void)", "int add(int a, int b)", "void task(void)"],
                answer: 0,
                explanation: "void show(int n) accepts one argument and returns no value."
              },
              {
                question: "Which category has no arguments and returns a value?",
                options: ["void task(void)", "int get(void)", "void show(int n)", "int add(int a, int b)"],
                answer: 1,
                explanation: "int get(void) has no parameters and returns an int."
              },
              {
                question: "What does void mean in a return type?",
                options: ["No return value", "No arguments", "An integer", "A pointer"],
                answer: 0,
                explanation: "void as a return type means the function returns no value."
              }
            ]
          },
          {
            id: "call-value-reference",
            title: "Call by value and call by reference",
            summary: "Call by value passes copies; call by reference passes addresses.",
            learningGoals: [
              "Explain the difference between call by value and call by reference.",
              "Use pointers for call by reference.",
              "Predict whether an original variable will change."
            ],
            explanation: [
              "In call by value, the value of each actual argument is copied into a formal parameter. The function changes only its local copy.",
              "In call by reference, the address of an actual variable is passed. The formal parameter is a pointer, and the function changes the value stored at that address.",
              "Call by reference is useful when a function must change the caller's variables.",
              "Note: the original notes had an error here, corrected. In the call-by-reference swap example, the actual values do change because the addresses are passed."
            ],
            analogy: "Call by value is like giving someone a photocopy to edit. Call by reference is like giving someone the original document and permission to edit it.",
            keyPoints: [
              "Call by value copies a value.",
              "Call by reference passes &variable.",
              "A pointer formal parameter uses * to access the stored value.",
              "Call by reference can change the caller's variable."
            ],
            syntax: {
              format: "void swap_value(int a, int b);       // value\nvoid swap_reference(int *a, int *b); // reference\nswap_reference(&x, &y);",
              parts: [
                { label: "int a", description: "A copied integer value." },
                { label: "int *a", description: "A pointer to an integer." },
                { label: "&x", description: "The address of variable x." },
                { label: "*a", description: "The value stored at the address in pointer a." }
              ]
            },
            example: {
              title: "Swap by value and by reference",
              code: `#include <stdio.h>

void swap_value(int a, int b);
void swap_reference(int *a, int *b);

int main(void)
{
    int x = 10, y = 20;
    swap_value(x, y);
    printf("Value: x=%d, y=%d\\n", x, y);
    swap_reference(&x, &y);
    printf("Reference: x=%d, y=%d\\n", x, y);
    return 0;
}

void swap_value(int a, int b)
{
    int temp = a;
    a = b;
    b = temp;
}

void swap_reference(int *a, int *b)
{
    int temp = *a;
    *a = *b;
    *b = temp;
}`,
              lineExplanations: [
                "Include stdio.h.",
                "A blank line.",
                "Declare the value-version swap.",
                "Declare the reference-version swap with pointer parameters.",
                "A blank line.",
                "Start main.",
                "Open main.",
                "Create x and y.",
                "Pass copies to swap_value.",
                "Print x and y; they are unchanged.",
                "Pass addresses to swap_reference.",
                "Print x and y; they have changed.",
                "Return 0.",
                "Close main.",
                "A blank line.",
                "Define swap_value.",
                "Open its body.",
                "Save a in temp.",
                "Assign b to a.",
                "Assign temp to b.",
                "Close swap_value.",
                "A blank line.",
                "Define swap_reference.",
                "Open its body.",
                "Save the value at address a.",
                "Store the value at b into address a.",
                "Store temp at address b.",
                "Close swap_reference."
              ],
              output: `Value: x=10, y=20
Reference: x=20, y=10`
            },
            diagram: {
              type: "call-value-ref",
              value: "swap_value(x, y) copies 10 and 20. x and y stay 10 and 20.",
              reference: "swap_reference(&x, &y) passes addresses. x and y become 20 and 10."
            },
            mistakes: [
              "Writing *p = &a instead of p = &a.",
              "Forgetting & when passing a variable by reference.",
              "Forgetting * when reading or writing through a pointer.",
              "Expecting call by value to change the caller's variables."
            ],
            understanding: [
              "I can explain the difference between a value and an address.",
              "I know when to use & and *.",
              "I can predict whether the caller's variables change."
            ],
            miniQuiz: [
              {
                question: "Which call passes a value by copy?",
                options: ["swap(x, y)", "swap(&x, &y)", "swap(*x, *y)", "swap(x*, y*)"],
                answer: 0,
                explanation: "swap(x, y) passes the values of x and y."
              },
              {
                question: "Which call passes addresses?",
                options: ["swap(x, y)", "swap(&x, &y)", "swap(x, *y)", "swap(*x, y)"],
                answer: 1,
                explanation: "&x and &y are the addresses of x and y."
              },
              {
                question: "What does *p mean?",
                options: ["The address in p", "The value stored at p", "A function call", "A comment"],
                answer: 1,
                explanation: "*p dereferences p and accesses the value at that address."
              }
            ],
            visualizer: {
              id: "swap-value-reference",
              title: "Swap: value vs reference",
              code: `swap_value(x, y);
swap_reference(&x, &y);`,
              steps: [
                { line: 1, values: { x: 10, y: 20, "value a": 10, "value b": 20 }, memory: [{ label: "x", value: 10 }, { label: "y", value: 20 }], explanation: "Call by value copies 10 and 20 into separate formal parameters." },
                { line: 1, values: { x: 10, y: 20, "value a": 20, "value b": 10 }, memory: [{ label: "x", value: 10 }, { label: "y", value: 20 }], explanation: "The copies swap, but the originals remain unchanged." },
                { line: 2, values: { x: 10, y: 20, "pointer a": "&x", "pointer b": "&y" }, memory: [{ label: "x", value: 10 }, { label: "y", value: 20 }], explanation: "Call by reference passes the addresses of x and y." },
                { line: 2, values: { x: 20, y: 10, "pointer a": "&x", "pointer b": "&y" }, memory: [{ label: "x", value: 20 }, { label: "y", value: 10 }], explanation: "The function changes the values stored at those addresses." }
              ]
            },
            tryIt: {
              type: "swap",
              description: "Change the original values and see the simulated call-by-value and call-by-reference results.",
              inputs: [
                { name: "a", label: "a", default: 10 },
                { name: "b", label: "b", default: 20 }
              ]
            }
          }
        ]
      },
      {
        id: "arrays-library",
        title: "Arrays and library functions",
        topics: [
          {
            id: "passing-arrays",
            title: "Passing arrays to functions",
            summary: "An array name gives a function access to the array's starting address.",
            learningGoals: [
              "Pass a one-dimensional array to a function.",
              "Explain why an array size is often passed separately.",
              "Read a function that calculates an average."
            ],
            explanation: [
              "When an array name is passed to a function, C passes the address of the first element. The function can access the same array elements.",
              "A parameter written as int marks[] is an array parameter, but it behaves like a pointer to the first element.",
              "A function cannot determine the complete array size from the parameter alone, so the program usually passes the number of elements as a separate argument."
            ],
            analogy: "Passing an array is like giving someone the address of the first locker in a row. They also need the number of lockers to know where to stop.",
            keyPoints: [
              "The array name is the starting address.",
              "Array parameters are often written int marks[].",
              "Pass the element count separately.",
              "A function can change the caller's array elements."
            ],
            syntax: {
              format: "float average(int marks[], int count);\naverage(marks, count);",
              parts: [
                { label: "int marks[]", description: "A parameter that receives the array's starting address." },
                { label: "int count", description: "The number of elements to process." },
                { label: "marks", description: "The array name used as an argument." }
              ]
            },
            example: {
              title: "Find the average of array elements",
              code: `#include <stdio.h>

float average(int marks[], int count);

int main(void)
{
    int marks[] = {90, 80, 70, 60};
    float result = average(marks, 4);
    printf("Average = %.2f\\n", result);
    return 0;
}

float average(int marks[], int count)
{
    int sum = 0;
    for (int i = 0; i < count; i++)
        sum += marks[i];
    return (float)sum / count;
}`,
              lineExplanations: [
                "Include stdio.h.",
                "A blank line.",
                "Declare average with an array parameter and count.",
                "A blank line.",
                "Start main.",
                "Open main.",
                "Create an integer array.",
                "Pass marks and its count; store the returned average.",
                "Print the average with two decimal places.",
                "Return 0.",
                "Close main.",
                "A blank line.",
                "Define average.",
                "Open the body.",
                "Start sum at zero.",
                "Loop from index 0 to count - 1.",
                "Add each array element to sum.",
                "Convert sum to float before division.",
                "Close average."
              ],
              output: `Average = 75.00`
            },
            diagram: {
              type: "pointer",
              variable: "marks[0]",
              value: "90",
              pointer: "marks",
              address: "starting address"
            },
            mistakes: [
              "Assuming the function knows the array length.",
              "Using a loop condition i <= count instead of i < count.",
              "Forgetting to pass the count.",
              "Using integer division when calculating a floating-point average."
            ],
            understanding: [
              "I can explain why the array name is an address.",
              "I know why count is passed separately.",
              "I can read a loop over an array parameter."
            ],
            miniQuiz: [
              {
                question: "What does an array name represent when passed to a function?",
                options: ["A copy of every element", "The starting address", "A fixed count", "A return value"],
                answer: 1,
                explanation: "An array name gives the starting address of the first element."
              },
              {
                question: "Why is count often passed with an array?",
                options: ["To change the type", "To know how many elements to process", "To create a prototype", "To return a value"],
                answer: 1,
                explanation: "The function needs the element count to stop the loop correctly."
              },
              {
                question: "Which loop condition processes count elements?",
                options: ["i <= count", "i < count", "i == count", "i > count"],
                answer: 1,
                explanation: "Indexes run from 0 through count - 1, so i < count is correct."
              }
            ]
          },
          {
            id: "library-functions",
            title: "Library functions and headers",
            summary: "Library functions are already declared and compiled; include their header to use them.",
            learningGoals: [
              "Explain the difference between library and user-defined functions.",
              "Choose a header for common library functions.",
              "Use a standard library function in a program."
            ],
            explanation: [
              "Library functions are supplied by the C compiler and standard library. They are already declared and compiled.",
              "A header file contains declarations that tell the compiler about the function name, parameters, and return type.",
              "The program includes the appropriate header, calls the function, and the linker connects the call to the compiled library code."
            ],
            analogy: "A library function is like a ready-made tool in a workshop. You include the tool's instruction sheet, then use the tool without building it yourself.",
            keyPoints: [
              "stdio.h provides printf and scanf.",
              "math.h provides functions such as sqrt and pow.",
              "stdlib.h provides general utilities.",
              "Library functions should not be modified by the user."
            ],
            syntax: {
              format: "#include <header.h>\nresult = library_function(arguments);",
              parts: [
                { label: "#include", description: "Adds a header's declarations to the program." },
                { label: "header.h", description: "The standard header that declares the function." },
                { label: "library_function", description: "A pre-defined function supplied by the C library." }
              ]
            },
            example: {
              title: "Use sqrt and pow from math.h",
              code: `#include <stdio.h>
#include <math.h>

int main(void)
{
    double root = sqrt(81.0);
    double power = pow(2.0, 5.0);
    printf("sqrt = %.0f\\n", root);
    printf("pow = %.0f\\n", power);
    return 0;
}`,
              lineExplanations: [
                "Include stdio.h for printf.",
                "Include math.h for sqrt and pow.",
                "A blank line.",
                "Start main.",
                "Open main.",
                "Calculate the square root of 81.",
                "Calculate 2 raised to the power 5.",
                "Print the square root.",
                "Print the power.",
                "Return 0.",
                "Close main."
              ],
              output: `sqrt = 9
pow = 32`
            },
            diagram: {
              type: "flow",
              nodes: ["Include header", "Call library function", "Linker finds compiled code", "Result returned"]
            },
            mistakes: [
              "Forgetting to include the required header.",
              "Using a library function without checking its parameter type.",
              "Trying to modify a standard library function.",
              "Forgetting to link the math library in a compiler that requires -lm."
            ],
            understanding: [
              "I can explain what a header file provides.",
              "I know the header for printf and sqrt.",
              "I can distinguish library functions from user-defined functions."
            ],
            miniQuiz: [
              {
                question: "Which header declares printf?",
                options: ["stdio.h", "math.h", "string.h", "ctype.h"],
                answer: 0,
                explanation: "printf is declared in stdio.h."
              },
              {
                question: "Which header declares sqrt?",
                options: ["stdio.h", "math.h", "stdlib.h", "ctype.h"],
                answer: 1,
                explanation: "sqrt is declared in math.h."
              },
              {
                question: "What does a header provide?",
                options: ["A function body", "A declaration", "The executable file", "A variable address"],
                answer: 1,
                explanation: "A header supplies declarations that tell the compiler how to call a function."
              }
            ]
          }
        ]
      },
      {
        id: "recursion",
        title: "Recursion",
        topics: [
          {
            id: "recursion-basics",
            title: "Recursion and base cases",
            summary: "A recursive function calls itself on a smaller problem and stops at a base case.",
            learningGoals: [
              "Explain recursion in simple words.",
              "Identify the base case and recursive case.",
              "Trace a small recursive call stack."
            ],
            explanation: [
              "Recursion happens when a function calls a copy of itself to solve a smaller version of the same problem.",
              "Every recursive function needs a base case. The base case stops the calls.",
              "The recursive case makes progress toward the base case.",
              "Recursion uses a call stack. Each call stores its own parameter values until it returns."
            ],
            analogy: "Recursion is like a stack of boxes. You open one smaller box at a time until you reach the empty box, then close each box in reverse order.",
            keyPoints: [
              "A recursive call invokes the same function.",
              "A base case stops recursion.",
              "A recursive case moves toward the base case.",
              "Each call has a separate stack frame."
            ],
            syntax: {
              format: "if (base_case) {\n    return base_value;\n} else {\n    return recursive_call(smaller_problem);\n}",
              parts: [
                { label: "base_case", description: "A condition that stops further calls." },
                { label: "base_value", description: "The direct answer returned by the base case." },
                { label: "smaller_problem", description: "Input that moves closer to the base case." }
              ]
            },
            example: {
              title: "Count down with recursion",
              code: `#include <stdio.h>

void count_down(int n);

int main(void)
{
    count_down(3);
    return 0;
}

void count_down(int n)
{
    if (n == 0)
        return;
    printf("%d\\n", n);
    count_down(n - 1);
}`,
              lineExplanations: [
                "Include stdio.h.",
                "A blank line.",
                "Declare count_down.",
                "A blank line.",
                "Start main.",
                "Open main.",
                "Start recursion with n = 3.",
                "Return 0.",
                "Close main.",
                "A blank line.",
                "Define count_down.",
                "Open the body.",
                "Check the base case.",
                "Stop when n is zero.",
                "Print n before the recursive call.",
                "Call count_down with a smaller value.",
                "Close count_down."
              ],
              output: `3
2
1`
            },
            diagram: {
              type: "call-stack",
              frames: [
                { title: "count_down(3)", detail: "print 3" },
                { title: "count_down(2)", detail: "print 2" },
                { title: "count_down(1)", detail: "print 1" },
                { title: "count_down(0)", detail: "base case" }
              ]
            },
            mistakes: [
              "Missing a base case.",
              "Making the recursive call move away from the base case.",
              "Using recursion for a task that is simpler with a loop.",
              "Ignoring stack overflow for very deep recursion."
            ],
            understanding: [
              "I can identify the base case.",
              "I can explain the recursive case.",
              "I know that each call has its own stack frame."
            ],
            miniQuiz: [
              {
                question: "What stops recursion?",
                options: ["A return type", "A base case", "A header", "A loop"],
                answer: 1,
                explanation: "A base case returns directly and stops further recursive calls."
              },
              {
                question: "What should the recursive case do?",
                options: ["Move closer to the base case", "Repeat the same input", "Remove the base case", "Return a pointer"],
                answer: 0,
                explanation: "The recursive case should make the problem smaller."
              },
              {
                question: "Where is each recursive call stored?",
                options: ["In a heap array", "In a call stack", "In a header", "In a library"],
                answer: 1,
                explanation: "Recursive calls are stored in separate call-stack frames."
              }
            ],
            visualizer: {
              id: "recursion-call-stack",
              title: "Count down call stack",
              code: `count_down(3);
count_down(2);
count_down(1);
count_down(0);`,
              steps: [
                { line: 1, values: { n: 3 }, stack: [{ title: "count_down(3)", detail: "print 3" }], explanation: "The first call is added to the stack." },
                { line: 2, values: { n: 2 }, stack: [{ title: "count_down(3)", detail: "print 3" }, { title: "count_down(2)", detail: "print 2" }], explanation: "The call for 2 is added above the call for 3." },
                { line: 3, values: { n: 1 }, stack: [{ title: "count_down(3)", detail: "print 3" }, { title: "count_down(2)", detail: "print 2" }, { title: "count_down(1)", detail: "print 1" }], explanation: "The stack grows as the problem becomes smaller." },
                { line: 4, values: { n: 0 }, stack: [{ title: "count_down(3)", detail: "print 3" }, { title: "count_down(2)", detail: "print 2" }, { title: "count_down(1)", detail: "print 1" }, { title: "count_down(0)", detail: "base case" }], explanation: "The base case stops recursion." },
                { line: 4, values: { n: 0 }, stack: [{ title: "count_down(3)", detail: "print 3" }, { title: "count_down(2)", detail: "print 2" }, { title: "count_down(1)", detail: "print 1" }], explanation: "The base-case frame returns and is removed." },
                { line: 3, values: { n: 1 }, stack: [{ title: "count_down(3)", detail: "print 3" }, { title: "count_down(2)", detail: "print 2" }], explanation: "The call for 1 returns." },
                { line: 2, values: { n: 2 }, stack: [{ title: "count_down(3)", detail: "print 3" }], explanation: "The call for 2 returns." },
                { line: 1, values: { n: 3 }, stack: [], explanation: "The call for 3 returns and the stack becomes empty." }
              ]
            }
          },
          {
            id: "factorial-fibonacci",
            title: "Factorial and Fibonacci recursion",
            summary: "Use base cases and smaller inputs to calculate factorial and Fibonacci values.",
            learningGoals: [
              "Calculate factorial with recursion.",
              "Explain the Fibonacci base cases.",
              "Compare recursive and iterative Fibonacci."
            ],
            explanation: [
              "Factorial is n! = n × (n - 1) × ... × 1. The recursive base case is 0! = 1.",
              "The source notes return 0 for n == 0, but that is incorrect. Note: the original notes had an error here, corrected. The website uses 1 for 0!.",
              "Fibonacci is 0, 1, 1, 2, 3, 5, ... . The recursive base cases are fib(0) = 0 and fib(1) = 1.",
              "Recursive Fibonacci repeats many smaller calculations. An iterative loop is usually more efficient."
            ],
            analogy: "Factorial recursion is a chain of multiplications. Fibonacci recursion is a family tree where the same smaller values may appear many times.",
            keyPoints: [
              "factorial(0) returns 1.",
              "factorial(n) returns n × factorial(n - 1).",
              "Fibonacci has two base cases.",
              "Iterative Fibonacci avoids repeated recursive work."
            ],
            syntax: {
              format: "int factorial(int n) {\n    if (n == 0) return 1;\n    return n * factorial(n - 1);\n}",
              parts: [
                { label: "n == 0", description: "The base case for factorial." },
                { label: "return 1", description: "The correct value of 0!." },
                { label: "factorial(n - 1)", description: "A smaller recursive problem." }
              ]
            },
            example: {
              title: "Factorial and Fibonacci",
              code: `#include <stdio.h>

int factorial(int n);
int fibonacci(int n);

int main(void)
{
    printf("5! = %d\\n", factorial(5));
    printf("fib(7) = %d\\n", fibonacci(7));
    return 0;
}

int factorial(int n)
{
    if (n == 0)
        return 1;
    return n * factorial(n - 1);
}

int fibonacci(int n)
{
    if (n == 0)
        return 0;
    if (n == 1)
        return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,
              lineExplanations: [
                "Include stdio.h.",
                "A blank line.",
                "Declare factorial.",
                "Declare fibonacci.",
                "A blank line.",
                "Start main.",
                "Open main.",
                "Call factorial(5) and print the result.",
                "Call fibonacci(7) and print the result.",
                "Return 0.",
                "Close main.",
                "A blank line.",
                "Define factorial.",
                "Open its body.",
                "Check the base case.",
                "Return 1 for 0!.",
                "Multiply n by factorial(n - 1).",
                "Close factorial.",
                "A blank line.",
                "Define fibonacci.",
                "Open its body.",
                "Return 0 for fib(0).",
                "Return 1 for fib(1).",
                "Return the sum of two smaller Fibonacci calls.",
                "Close fibonacci."
              ],
              output: `5! = 120
fib(7) = 13`
            },
            diagram: {
              type: "call-stack",
              frames: [
                { title: "factorial(3)", detail: "3 × factorial(2)" },
                { title: "factorial(2)", detail: "2 × factorial(1)" },
                { title: "factorial(1)", detail: "1 × factorial(0)" },
                { title: "factorial(0)", detail: "return 1" }
              ]
            },
            mistakes: [
              "Returning 0 for 0!.",
              "Missing one of the Fibonacci base cases.",
              "Calling fibonacci(n) without making n smaller.",
              "Using recursive Fibonacci for a very large n without considering repeated work."
            ],
            understanding: [
              "I know 0! equals 1.",
              "I can explain Fibonacci's two base cases.",
              "I can compare recursion with iteration."
            ],
            miniQuiz: [
              {
                question: "What is 0!?",
                options: ["0", "1", "Undefined", "-1"],
                answer: 1,
                explanation: "By definition, 0! is 1."
              },
              {
                question: "What is fib(0)?",
                options: ["0", "1", "2", "Undefined"],
                answer: 0,
                explanation: "The first Fibonacci base case is fib(0) = 0."
              },
              {
                question: "Why can recursive Fibonacci be slow?",
                options: ["It uses no base case", "It repeats smaller calculations", "It cannot use return", "It only works for 0"],
                answer: 1,
                explanation: "Recursive Fibonacci calculates the same smaller values many times."
              }
            ],
            visualizers: [
              {
                id: "factorial-recursion",
                title: "Factorial call stack",
                code: `factorial(3);
factorial(2);
factorial(1);
factorial(0);`,
                steps: [
                  { line: 1, values: { n: 3 }, stack: [{ title: "factorial(3)", detail: "3 × factorial(2)" }], explanation: "Call factorial(3)." },
                  { line: 2, values: { n: 2 }, stack: [{ title: "factorial(3)", detail: "3 × factorial(2)" }, { title: "factorial(2)", detail: "2 × factorial(1)" }], explanation: "The call stack grows." },
                  { line: 3, values: { n: 1 }, stack: [{ title: "factorial(3)", detail: "3 × factorial(2)" }, { title: "factorial(2)", detail: "2 × factorial(1)" }, { title: "factorial(1)", detail: "1 × factorial(0)" }], explanation: "Another frame is added." },
                  { line: 4, values: { n: 0 }, stack: [{ title: "factorial(3)", detail: "3 × factorial(2)" }, { title: "factorial(2)", detail: "2 × factorial(1)" }, { title: "factorial(1)", detail: "1 × factorial(0)" }, { title: "factorial(0)", detail: "return 1" }], explanation: "The base case returns 1." },
                  { line: 3, values: { result: 1 }, stack: [{ title: "factorial(3)", detail: "3 × factorial(2)" }, { title: "factorial(2)", detail: "2 × factorial(1)" }, { title: "factorial(1)", detail: "1 × 1" }], explanation: "factorial(1) returns 1." },
                  { line: 2, values: { result: 2 }, stack: [{ title: "factorial(3)", detail: "3 × factorial(2)" }, { title: "factorial(2)", detail: "2 × 1" }], explanation: "factorial(2) returns 2." },
                  { line: 1, values: { result: 6 }, stack: [], explanation: "factorial(3) returns 6." }
                ]
              },
              {
                id: "fibonacci-recursion",
                title: "Fibonacci recursion",
                code: `fibonacci(4);
fibonacci(3);
fibonacci(2);
fibonacci(1);`,
                steps: [
                  { line: 1, values: { n: 4 }, stack: [{ title: "fib(4)", detail: "fib(3) + fib(2)" }], explanation: "fib(4) splits into two smaller calls." },
                  { line: 2, values: { n: 3 }, stack: [{ title: "fib(4)", detail: "fib(3) + fib(2)" }, { title: "fib(3)", detail: "fib(2) + fib(1)" }], explanation: "The first branch calls fib(3)." },
                  { line: 3, values: { n: 2 }, stack: [{ title: "fib(4)", detail: "fib(3) + fib(2)" }, { title: "fib(3)", detail: "fib(2) + fib(1)" }, { title: "fib(2)", detail: "fib(1) + fib(0)" }], explanation: "fib(2) splits again." },
                  { line: 4, values: { n: 1 }, stack: [{ title: "fib(4)", detail: "fib(3) + fib(2)" }, { title: "fib(3)", detail: "fib(2) + fib(1)" }, { title: "fib(2)", detail: "fib(1) + fib(0)" }, { title: "fib(1)", detail: "return 1" }], explanation: "The base case fib(1) returns 1." },
                  { line: 3, values: { result: 1 }, stack: [{ title: "fib(4)", detail: "fib(3) + fib(2)" }, { title: "fib(3)", detail: "fib(2) + fib(1)" }], explanation: "fib(2) returns 1." },
                  { line: 2, values: { result: 2 }, stack: [{ title: "fib(4)", detail: "fib(3) + fib(2)" }], explanation: "fib(3) returns 2." },
                  { line: 1, values: { result: 3 }, stack: [], explanation: "fib(4) returns 3." }
                ]
              }
            ],
            tryIt: {
              type: "factorial",
              description: "Enter a non-negative integer to simulate factorial.",
              inputs: [
                { name: "n", label: "n", default: 5, min: 0, max: 20 }
              ]
            }
          }
        ]
      }
    ],
    questionBank: [
      {
        id: "m4-q1",
        question: "Define a function. Explain its structure in C with a suitable example.",
        marks: 8,
        answer: {
          definition: "A function is a named block of statements that performs one task. It supports reuse, modularity, and easier debugging.",
          syntax: "return_type function_name(parameter_list)\n{\n    local_declarations;\n    statements;\n    return value;\n}",
          program: `#include <stdio.h>
int square(int n);
int main(void)
{
    int result = square(5);
    printf("%d\\n", result);
    return 0;
}
int square(int n)
{
    return n * n;
}`,
          output: `25`,
          conclusion: "The prototype declares square, main calls it, and the definition performs the task."
        }
      },
      {
        id: "m4-q2",
        question: "Explain the different categories of functions in C with suitable programs.",
        marks: 8,
        answer: {
          definition: "Functions can be grouped by arguments and return value: no arguments/no return, no arguments/with return, with arguments/no return, and with arguments/with return.",
          syntax: "void task(void);\nint get(void);\nvoid show(int n);\nint add(int a, int b);",
          program: `#include <stdio.h>
void greet(void);
int add(int a, int b);
int main(void)
{
    greet();
    printf("%d\\n", add(3, 4));
    return 0;
}
void greet(void)
{
    printf("Hello\\n");
}
int add(int a, int b)
{
    return a + b;
}`,
          output: `Hello
7`,
          conclusion: "The program demonstrates a no-argument/no-return function and an argument/return function."
        }
      },
      {
        id: "m4-q3",
        question: "Discuss the various ways of passing parameters to functions.",
        marks: 8,
        answer: {
          definition: "C commonly passes parameters by value and by reference. By value, a copy is passed. By reference, an address is passed and a pointer accesses the original variable.",
          syntax: "void by_value(int a);\nvoid by_reference(int *a);\nby_reference(&x);",
          program: `#include <stdio.h>
void by_value(int a);
void by_reference(int *a);
int main(void)
{
    int x = 5;
    by_value(x);
    printf("After value: %d\\n", x);
    by_reference(&x);
    printf("After reference: %d\\n", x);
    return 0;
}
void by_value(int a) { a = 10; }
void by_reference(int *a) { *a = 10; }`,
          output: `After value: 5
After reference: 10`,
          conclusion: "Call by value keeps the original unchanged; call by reference changes it."
        }
      },
      {
        id: "m4-q4",
        question: "What is recursion? Write a C program to evaluate the factorial of a given number using recursion.",
        marks: 8,
        answer: {
          definition: "Recursion is a process where a function calls itself on a smaller problem. A base case stops the calls.",
          syntax: "int factorial(int n)\n{\n    if (n == 0) return 1;\n    return n * factorial(n - 1);\n}",
          program: `#include <stdio.h>
int factorial(int n);
int main(void)
{
    int n = 5;
    printf("%d! = %d\\n", n, factorial(n));
    return 0;
}
int factorial(int n)
{
    if (n == 0)
        return 1;
    return n * factorial(n - 1);
}`,
          output: `5! = 120`,
          conclusion: "The base case is 0! = 1, and each recursive call uses n - 1."
        }
      },
      {
        id: "m4-q5",
        question: "Write a C program to generate the Fibonacci series up to n terms using both iterative and recursive methods. Compare the advantages of each approach.",
        marks: 8,
        answer: {
          definition: "Fibonacci starts with 0 and 1. Each next term is the sum of the previous two terms.",
          syntax: "int fibonacci(int n)\n{\n    if (n == 0) return 0;\n    if (n == 1) return 1;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}",
          program: `#include <stdio.h>
int fibonacci(int n);
int main(void)
{
    int n = 7, a = 0, b = 1;
    printf("Iterative: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", a);
        int next = a + b;
        a = b;
        b = next;
    }
    printf("\\nRecursive: ");
    for (int i = 0; i < n; i++)
        printf("%d ", fibonacci(i));
    return 0;
}
int fibonacci(int n)
{
    if (n == 0) return 0;
    if (n == 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,
          output: `Iterative: 0 1 1 2 3 5 8
Recursive: 0 1 1 2 3 5 8`,
          conclusion: "Iteration is usually faster and uses less stack space. Recursion directly mirrors the Fibonacci definition."
        }
      },
      {
        id: "m4-q6",
        question: "Write a C program to generate all perfect numbers within a specified range using functions.",
        marks: 8,
        answer: {
          definition: "A perfect number equals the sum of its positive factors excluding itself.",
          syntax: "int is_perfect(int n);\nint sum = 0;\nfor (int i = 1; i < n; i++) if (n % i == 0) sum += i;",
          program: `#include <stdio.h>
int is_perfect(int n);
int main(void)
{
    int low = 1, high = 500;
    for (int n = low; n <= high; n++)
        if (is_perfect(n))
            printf("%d ", n);
    return 0;
}
int is_perfect(int n)
{
    int sum = 0;
    for (int i = 1; i < n; i++)
        if (n % i == 0)
            sum += i;
    return sum == n;
}`,
          output: `6 28 496`,
          conclusion: "The function tests one number; main repeats it for the selected range."
        }
      },
      {
        id: "m4-q7",
        question: "Write a C program to convert a given binary number into its decimal equivalent using recursion.",
        marks: 8,
        answer: {
          definition: "A binary number is converted by multiplying each binary digit by a power of 2.",
          syntax: "int binary_to_decimal(int n)\n{\n    if (n == 0) return 0;\n    return (n % 10) + 2 * binary_to_decimal(n / 10);\n}",
          program: `#include <stdio.h>
int binary_to_decimal(int n);
int main(void)
{
    int binary = 1011;
    printf("%d\\n", binary_to_decimal(binary));
    return 0;
}
int binary_to_decimal(int n)
{
    if (n == 0)
        return 0;
    return (n % 10) + 2 * binary_to_decimal(n / 10);
}`,
          output: `11`,
          conclusion: "The recursive function processes the rightmost digit and doubles the result from the remaining digits."
        }
      },
      {
        id: "m4-q8",
        question: "Discuss the implementation of a user-defined function with a suitable example.",
        marks: 8,
        answer: {
          definition: "A user-defined function is created by the programmer. It has a prototype, call, and definition.",
          syntax: "int maximum(int a, int b);\nmaximum(x, y);\nint maximum(int a, int b) { ... }",
          program: `#include <stdio.h>
int maximum(int a, int b);
int main(void)
{
    int x = 12, y = 9;
    printf("%d\\n", maximum(x, y));
    return 0;
}
int maximum(int a, int b)
{
    return a > b ? a : b;
}`,
          output: `12`,
          conclusion: "The prototype declares maximum, main calls it, and the definition returns the larger value."
        }
      }
    ],
    quiz: [
      { id: "m4-quiz-1", question: "Which function is present in every C program?", options: ["main()", "printf()", "scanf()", "return()"], answer: 0, explanation: "Execution starts in main()." },
      { id: "m4-quiz-2", question: "What does void mean as a return type?", options: ["No return value", "No parameters", "One integer", "A pointer"], answer: 0, explanation: "void return type means no value is returned." },
      { id: "m4-quiz-3", question: "In square(6), what is 6?", options: ["Formal parameter", "Actual argument", "Prototype", "Header"], answer: 1, explanation: "6 is supplied in the call and is an actual argument." },
      { id: "m4-quiz-4", question: "Which function category accepts arguments and returns a value?", options: ["void task(void)", "int get(void)", "void show(int n)", "int add(int a, int b)"], answer: 3, explanation: "int add(int a, int b) accepts two arguments and returns an int." },
      { id: "m4-quiz-5", question: "What is copied in call by value?", options: ["The address", "The value", "The function name", "The prototype"], answer: 1, explanation: "Call by value copies the actual value." },
      { id: "m4-quiz-6", question: "Which call passes an address?", options: ["swap(x, y)", "swap(&x, &y)", "swap(*x, *y)", "swap(x*, y*)"], answer: 1, explanation: "&x and &y pass addresses." },
      { id: "m4-quiz-7", question: "What does *p access?", options: ["The address of p", "The value at p", "The type of p", "The prototype"], answer: 1, explanation: "*p dereferences p." },
      { id: "m4-quiz-8", question: "What does an array name represent in a function call?", options: ["A copy", "The starting address", "A function", "A return value"], answer: 1, explanation: "An array name gives the starting address." },
      { id: "m4-quiz-9", question: "Why pass count with an array?", options: ["To know the element count", "To change the array type", "To create a prototype", "To print the array"], answer: 0, explanation: "The function needs count to know how many elements to process." },
      { id: "m4-quiz-10", question: "Which header declares printf?", options: ["stdio.h", "math.h", "ctype.h", "string.h"], answer: 0, explanation: "printf is declared in stdio.h." },
      { id: "m4-quiz-11", question: "What is the base case in factorial?", options: ["n == 0", "n == 10", "n < 0", "n > 0"], answer: 0, explanation: "factorial(0) is the base case." },
      { id: "m4-quiz-12", question: "What is 0!?", options: ["0", "1", "Undefined", "-1"], answer: 1, explanation: "0! is defined as 1." },
      { id: "m4-quiz-13", question: "Which is the first Fibonacci value?", options: ["0", "1", "2", "3"], answer: 0, explanation: "The sequence begins with 0." },
      { id: "m4-quiz-14", question: "Find the bug: int fact(int n) { if (n == 0) return 0; return n * fact(n - 1); }", options: ["0! should return 1", "The parameter is wrong", "The return type is wrong", "There is no bug"], answer: 0, explanation: "The base case should return 1 because 0! = 1." },
      { id: "m4-quiz-15", question: "What is the output? int f(int n) { if (n == 0) return 1; return n * f(n - 1); } printf(\"%d\", f(3));", options: ["3", "6", "9", "0"], answer: 1, explanation: "f(3) = 3 × 2 × 1 = 6." }
    ],
    labPrograms: [
      {
        id: "lab-array-sum",
        title: "Array sum",
        aim: "Read n integers into an array and find their sum.",
        algorithm: ["Read n.", "Read n integers into the array.", "Set sum to 0.", "Add each element to sum.", "Print sum."],
        flowchart: `<svg class="flowchart" viewBox="0 0 420 300" role="img" aria-label="Array sum flowchart"><rect x="150" y="10" width="120" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="36" fill="#eff5f1" text-anchor="middle">Start</text><path d="M210 52v30" stroke="#89949d"/><rect x="130" y="82" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="108" fill="#eff5f1" text-anchor="middle">Read n and array</text><path d="M210 124v30" stroke="#89949d"/><rect x="130" y="154" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="180" fill="#eff5f1" text-anchor="middle">Add each element</text><path d="M210 196v30" stroke="#89949d"/><rect x="130" y="226" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="252" fill="#eff5f1" text-anchor="middle">Print sum</text></svg>`,
        code: `#include <stdio.h>
int main(void)
{
    int n, sum = 0;
    printf("Enter n: ");
    scanf("%d", &n);
    int arr[n];
    for (int i = 0; i < n; i++)
        scanf("%d", &arr[i]);
    for (int i = 0; i < n; i++)
        sum += arr[i];
    printf("Sum = %d\\n", sum);
    return 0;
}`,
        input: `5
10 20 30 40 50`,
        output: `Sum = 150`,
        viva: [
          { question: "What is an array?", answer: "An array stores multiple values of the same data type in contiguous memory." },
          { question: "Why is i < n used?", answer: "Array indexes run from 0 to n - 1." }
        ]
      },
      {
        id: "lab-largest",
        title: "Largest element",
        aim: "Find the largest element in an integer array.",
        algorithm: ["Read n.", "Read n integers.", "Set largest to the first element.", "Compare every remaining element.", "Print largest."],
        flowchart: `<svg class="flowchart" viewBox="0 0 420 300" role="img" aria-label="Largest element flowchart"><rect x="150" y="10" width="120" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="36" fill="#eff5f1" text-anchor="middle">Start</text><path d="M210 52v30" stroke="#89949d"/><rect x="130" y="82" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="108" fill="#eff5f1" text-anchor="middle">Read array</text><path d="M210 124v30" stroke="#89949d"/><rect x="130" y="154" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="180" fill="#eff5f1" text-anchor="middle">Compare elements</text><path d="M210 196v30" stroke="#89949d"/><rect x="130" y="226" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="252" fill="#eff5f1" text-anchor="middle">Print largest</text></svg>`,
        code: `#include <stdio.h>
int main(void)
{
    int n;
    scanf("%d", &n);
    int arr[n];
    for (int i = 0; i < n; i++)
        scanf("%d", &arr[i]);
    int largest = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > largest)
            largest = arr[i];
    printf("Largest = %d\\n", largest);
    return 0;
}`,
        input: `5
12 47 9 31 20`,
        output: `Largest = 47`,
        viva: [
          { question: "Why initialize largest to arr[0]?", answer: "It gives a valid starting value from the array." },
          { question: "What happens for an empty array?", answer: "The program has no valid first element, so n should be at least one." }
        ]
      },
      {
        id: "lab-even-odd",
        title: "Even or odd",
        aim: "Use a function to check whether an integer is even or odd.",
        algorithm: ["Read a number.", "Call a function.", "Use n % 2 == 0.", "Return 1 for even and 0 for odd.", "Print the result."],
        flowchart: `<svg class="flowchart" viewBox="0 0 420 300" role="img" aria-label="Even or odd flowchart"><rect x="150" y="10" width="120" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="36" fill="#eff5f1" text-anchor="middle">Start</text><path d="M210 52v30" stroke="#89949d"/><rect x="130" y="82" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="108" fill="#eff5f1" text-anchor="middle">Read n</text><path d="M210 124v30" stroke="#89949d"/><polygon points="210,154 275,190 210,226 145,190" fill="#1d2935" stroke="#78f26d"/><text x="210" y="194" fill="#eff5f1" text-anchor="middle">n % 2 == 0?</text><path d="M275 190h45" stroke="#89949d"/><text x="320" y="184" fill="#89949d">Yes</text><path d="M145 190h-45" stroke="#89949d"/><text x="100" y="184" fill="#89949d">No</text></svg>`,
        code: `#include <stdio.h>
int is_even(int n);
int main(void)
{
    int n;
    scanf("%d", &n);
    if (is_even(n))
        printf("Even\\n");
    else
        printf("Odd\\n");
    return 0;
}
int is_even(int n)
{
    return n % 2 == 0;
}`,
        input: `14`,
        output: `Even`,
        viva: [
          { question: "What does n % 2 return?", answer: "It returns the remainder after division by 2." },
          { question: "What value does is_even return?", answer: "It returns 1 for even and 0 for odd." }
        ]
      },
      {
        id: "lab-factorial",
        title: "Factorial by recursion",
        aim: "Calculate n! using a recursive function.",
        algorithm: ["Read n.", "Call factorial(n).", "If n == 0, return 1.", "Otherwise return n × factorial(n - 1).", "Print the result."],
        flowchart: `<svg class="flowchart" viewBox="0 0 420 300" role="img" aria-label="Factorial recursion flowchart"><rect x="150" y="10" width="120" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="36" fill="#eff5f1" text-anchor="middle">Start</text><path d="M210 52v30" stroke="#89949d"/><rect x="130" y="82" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="108" fill="#eff5f1" text-anchor="middle">Read n</text><path d="M210 124v30" stroke="#89949d"/><polygon points="210,154 275,190 210,226 145,190" fill="#1d2935" stroke="#78f26d"/><text x="210" y="194" fill="#eff5f1" text-anchor="middle">n == 0?</text><path d="M275 190h45" stroke="#89949d"/><text x="320" y="184" fill="#89949d">Yes: 1</text><path d="M145 190h-45" stroke="#89949d"/><text x="100" y="184" fill="#89949d">No</text></svg>`,
        code: `#include <stdio.h>
int factorial(int n);
int main(void)
{
    int n;
    scanf("%d", &n);
    printf("%d! = %d\\n", n, factorial(n));
    return 0;
}
int factorial(int n)
{
    if (n == 0)
        return 1;
    return n * factorial(n - 1);
}`,
        input: `5`,
        output: `5! = 120`,
        viva: [
          { question: "What is the base case?", answer: "n == 0, where the function returns 1." },
          { question: "Why is 0! equal to 1?", answer: "It is the standard definition used by factorial and combinatorics." }
        ]
      },
      {
        id: "lab-linear-search",
        title: "Linear search",
        aim: "Search for a target in an array and print its index.",
        algorithm: ["Read n.", "Read n array elements.", "Read target.", "Check each element from index 0.", "Print the index or -1."],
        flowchart: `<svg class="flowchart" viewBox="0 0 420 300" role="img" aria-label="Linear search flowchart"><rect x="150" y="10" width="120" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="36" fill="#eff5f1" text-anchor="middle">Start</text><path d="M210 52v30" stroke="#89949d"/><rect x="130" y="82" width="160" height="42" rx="8" fill="#1d2935" stroke="#78f26d"/><text x="210" y="108" fill="#eff5f1" text-anchor="middle">Read array and target</text><path d="M210 124v30" stroke="#89949d"/><polygon points="210,154 275,190 210,226 145,190" fill="#1d2935" stroke="#78f26d"/><text x="210" y="194" fill="#eff5f1" text-anchor="middle">Element == target?</text><path d="M275 190h45" stroke="#89949d"/><text x="320" y="184" fill="#89949d">Yes</text><path d="M145 190h-45" stroke="#89949d"/><text x="100" y="184" fill="#89949d">No</text></svg>`,
        code: `#include <stdio.h>
int linear_search(int arr[], int n, int target);
int main(void)
{
    int n, target;
    scanf("%d", &n);
    int arr[n];
    for (int i = 0; i < n; i++)
        scanf("%d", &arr[i]);
    scanf("%d", &target);
    printf("Index = %d\\n", linear_search(arr, n, target));
    return 0;
}
int linear_search(int arr[], int n, int target)
{
    for (int i = 0; i < n; i++)
        if (arr[i] == target)
            return i;
    return -1;
}`,
        input: `5
10 20 30 40 50
40`,
        output: `Index = 3`,
        viva: [
          { question: "What is the worst-case complexity?", answer: "O(n), because every element may be checked." },
          { question: "What does -1 mean?", answer: "The target was not found." }
        ]
      }
    ],
    quickRevision: [
      { title: "Function definition", code: "return_type name(type parameter) {\n    statements;\n    return value;\n}" },
      { title: "Function declaration", code: "int add(int a, int b);" },
      { title: "Function call", code: "int result = add(x, y);" },
      { title: "Call by value", items: ["Copies the value.", "Original variable is unchanged.", "Prototype: void f(int x);"] },
      { title: "Call by reference", items: ["Passes an address.", "Uses a pointer parameter.", "Prototype: void f(int *x);", "Call: f(&x);"] },
      { title: "Array parameter", code: "float average(int marks[], int count);" },
      { title: "Recursion", items: ["Must have a base case.", "Recursive case makes the problem smaller.", "Each call uses a stack frame."] },
      { title: "Factorial", code: "if (n == 0) return 1;\nreturn n * factorial(n - 1);" },
      { title: "Fibonacci", code: "if (n == 0) return 0;\nif (n == 1) return 1;\nreturn fibonacci(n - 1) + fibonacci(n - 2);" }
    ]
  };
})();
