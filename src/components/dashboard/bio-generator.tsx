'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateConciseBio } from '@/lib/actions';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription } from '../ui/alert';

const initialState = {
  biography: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      <BrainCircuit className="mr-2 h-4 w-4" />
      {pending ? 'Generating...' : 'Generate Bio'}
    </Button>
  );
}

export function BioGenerator({ professionalData }: { professionalData: string }) {
  const [state, formAction] = useActionState(generateConciseBio, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="professionalData" value={professionalData} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label className="font-semibold">Bio Length</Label>
          <RadioGroup defaultValue="short" name="bioLength" className="mt-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="short" id="short" />
              <Label htmlFor="short">Short</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="medium" id="medium" />
              <Label htmlFor="medium">Medium</Label>
            </div>
          </RadioGroup>
        </div>
        <div>
          <Label className="font-semibold">Tone</Label>
          <RadioGroup defaultValue="formal" name="tone" className="mt-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="formal" id="formal" />
              <Label htmlFor="formal">Formal</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="informal" id="informal" />
              <Label htmlFor="informal">Informal</Label>
            </div>
          </RadioGroup>
        </div>
      </div>
      <div className="flex justify-end">
        <SubmitButton />
      </div>

      {state.error && (
        <Alert variant="destructive">
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.biography && (
        <div className="space-y-2 rounded-lg border bg-muted/50 p-4">
          <p className="text-sm font-semibold">Generated Bio:</p>
          <p className="text-sm text-foreground">{state.biography}</p>
        </div>
      )}
    </form>
  );
}
