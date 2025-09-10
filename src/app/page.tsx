import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen px-5 relative bg-black">
      <span className="w-80 h-80 left-1 top-10 blur-[100px] bg-purple-600 absolute rounded-full z-1"></span>
      <span className="w-80 h-80 left-30 top-60 blur-[100px] bg-purple-600 absolute rounded-full z-1"></span>
      <span className="w-80 h-80 left-1 top-110 blur-[100px] bg-purple-600 absolute rounded-full z-1"></span>
      <Card className="w-[700px] h-[800px] grid grid-rows-[min-content_1fr_min-content] z-2 bg-white/10">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-white">
            Chat AI
          </CardTitle>
          <CardDescription className="text-lg text-gray-200">
            Using Vercel SDK to create a Chat Bot.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-10 px-5">
          <div className="flex flex-row-reverse max-w-[700px] gap-3">
            <Avatar>
              <AvatarFallback>KM</AvatarFallback>
              <AvatarImage src="https://github.com/kauanconstancio.png" />
            </Avatar>
            <p className="text-gray-300">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Doloremque quis voluptatum voluptas ratione voluptatem debitis ut
              quibusdam maxime ullam mollitia a id corrupti unde adipisci,
              eveniet vitae culpa! Ducimus, dolore!
            </p>
          </div>
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>RS</AvatarFallback>
              <AvatarImage src="https://github.com/rocketseat.png" />
            </Avatar>
            <p className="text-gray-300">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Soluta,
              accusantium voluptatibus pariatur sunt, praesentium vero assumenda
              neque alias iusto possimus iste maiores vel! Nobis at maiores
              neque enim voluptates doloribus?
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <form action="" className="flex gap-3 w-full">
            <Input
              placeholder="Pergunte ao Niky.AI"
              className="w-full text-white"
            ></Input>
            <Button className="cursor-pointer bg-purple-600" type="submit">
              <Send />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
