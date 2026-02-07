import { useForm } from "@refinedev/react-hook-form";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter 
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";





export function CreatePostDialog(){
    const [open,setOpen] = useState(false);

    const {
        register,
        handleSubmit,
        refineCore : {onFinish},
        formState : {errors},
    } = useForm({
        refineCoreProps: {
            resource: "posts",
            action: "create",
            onMutationSuccess:(data) =>{
                setOpen(false);
                toast.success("Post Created!",{
                    description:`"${data?.data?.title} has been added to your planner"`,
                })
            },
        }
    });



    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Plus size={16} />
                </Button>
            </DialogTrigger>
            <DialogContent className={`sm:max-w-106.25`}>
                <DialogHeader>
                    <DialogTitle>
                        Create New Content
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit(onFinish)} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="title">Post Title</Label>
                        <Input 
                            id="title"
                            {...register("title",{required: "Title is required"})}
                            placeholder="e.g. My Awesome Blog Post"
                        />
                        {errors.title && <p className="text-xs text-red-500">{errors.title.message as string}</p>}
                    </div>


                    <div className="grid gap-2">
                        <Label htmlFor="status">Status</Label>
                        <Input 
                            id="status"
                            {...register("status")}
                            defaultValue="draft"
                        />
                    </div>


                    <DialogFooter>
                        <Button type="submit">Save Content</Button>
                    </DialogFooter>
                </form>



            </DialogContent>
        </Dialog>
    );
}