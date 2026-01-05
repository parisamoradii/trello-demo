import Todolist from "@/components/todos/todoLists/todo-list";
import { ITodoListRepository } from "@/repository/ITodoListRepository";
import { createRequestContainer } from "@/repository/requestContainer";
import { CreateTodoList, TodoList } from "@/types/todoList";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body: CreateTodoList = await req.json();

        if (!body) {
            return NextResponse.json({ error: "Invalid data" }, { status: 400 });
        }

        const requestContainer = createRequestContainer()
        const todoListRepository = requestContainer.resolve<ITodoListRepository>('ITodoListRepository');

        const todoList = new TodoList(body);
        const id = todoListRepository.add(todoList);

        return NextResponse.json({ id: id, message: "TodoLists create successfully" });
    } catch (err) {
        console.error("Error creating TodoLists:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
