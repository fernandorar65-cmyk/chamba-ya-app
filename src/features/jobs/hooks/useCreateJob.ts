import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { createJob } from '@/features/jobs/services/jobService';
import { createJobDefaults, createJobSchema, type CreateJobValues } from '@/features/jobs/utils/createJobSchema';
import { apiErrorMessage } from '@/shared/services';

export function useCreateJob() {
  const form = useForm<CreateJobValues>({
    resolver: zodResolver(createJobSchema),
    defaultValues: createJobDefaults,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = () =>
    new Promise<string | null>((resolve) => {
      form.handleSubmit(
        async (values) => {
          setIsSubmitting(true);
          setError(null);
          try {
            const created = await createJob(values);
            resolve(created.id);
          } catch (caught) {
            setError(apiErrorMessage(caught));
            resolve(null);
          } finally {
            setIsSubmitting(false);
          }
        },
        () => resolve(null),
      )();
    });

  return { form, submit, isSubmitting, error };
}
