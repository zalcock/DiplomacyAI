'use client';

import { useEffect, useRef, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { addContact } from '@/lib/actions';
import { Textarea } from '../ui/textarea';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Adding Contact...' : 'Add Contact'}
    </Button>
  );
}

export function AddContact({ children }: { children: React.ReactNode }) {
  const [state, formAction] = useActionState(addContact, initialState);
  const [isOpen, setIsOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: 'Success',
        description: state.message,
      });
      setIsOpen(false);
      formRef.current?.reset();
    } else if (state.message && state.errors) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Contact</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new contact to your list.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={formAction} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" name="name" className="col-span-3" required />
          </div>
           {state.errors?.name && <p className="col-start-2 col-span-3 text-sm text-destructive">{state.errors.name}</p>}

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input id="title" name="title" className="col-span-3" required />
          </div>
          {state.errors?.title && <p className="col-start-2 col-span-3 text-sm text-destructive">{state.errors.title}</p>}

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="linkedinProfileUrl" className="text-right">
              LinkedIn
            </Label>
            <Input
              id="linkedinProfileUrl"
              name="linkedinProfileUrl"
              className="col-span-3"
              placeholder="https://linkedin.com/in/..."
              required
            />
          </div>
           {state.errors?.linkedinProfileUrl && <p className="col-start-2 col-span-3 text-sm text-destructive">{state.errors.linkedinProfileUrl}</p>}

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="currentPosition" className="text-right">
              Current Role
            </Label>
            <Textarea
              id="currentPosition"
              name="currentPosition"
              className="col-span-3"
              placeholder="e.g., CEO at Company"
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="education" className="text-right">
              Education
            </Label>
            <Textarea
              id="education"
              name="education"
              className="col-span-3"
              placeholder="Comma-separated list, e.g., MIT, Harvard"
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="pastRoles" className="text-right">
              Past Roles
            </Label>
            <Textarea
              id="pastRoles"
              name="pastRoles"
              className="col-span-3"
              placeholder="Comma-separated list"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="memberships" className="text-right">
              Memberships
            </Label>
            <Input
              id="memberships"
              name="memberships"
              className="col-span-3"
              placeholder="Comma-separated list"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="languages" className="text-right">
              Languages
            </Label>
            <Input
              id="languages"
              name="languages"
              className="col-span-3"
              placeholder="Comma-separated list"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="interests" className="text-right">
              Interests
            </Label>
            <Input
              id="interests"
              name="interests"
              className="col-span-3"
              placeholder="Comma-separated list"
            />
          </div>
          <DialogFooter>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
