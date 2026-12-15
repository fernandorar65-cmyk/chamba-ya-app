import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import { loadWorkProfile, saveWorkProfile } from '@/features/profile/services/profileService';
import type { WorkProfile } from '@/features/profile/types/MemberProfile';
import { workProfileSchema, type WorkProfileValues } from '@/features/profile/utils/workProfileSchema';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';
import { apiErrorMessage } from '@/shared/services';

const emptyValues: WorkProfileValues = { specialtyIds: [], districtIds: [], experience: '' };

export function useWorkProfileEditor() {
  const loader = useCallback(async (): Promise<WorkProfile | null> => {
    await loadWorkProfile();
    return null;
  }, []);
  const catalog = useLocalCatalog(loader);
  const form = useForm<WorkProfileValues>({
    resolver: zodResolver(workProfileSchema),
    defaultValues: emptyValues,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!catalog.data) return;
    form.reset(toFormValues(catalog.data));
  }, [catalog.data, form]);

  const save = () =>
    new Promise<string | null>((resolve) => {
      form.handleSubmit(
        async (values) => {
          setIsSaving(true);
          setError(null);
          try {
            await saveWorkProfile(values);
            resolve(null);
          } catch (caught) {
            setError(apiErrorMessage(caught));
            resolve(null);
          } finally {
            setIsSaving(false);
          }
        },
        () => resolve(null),
      )();
    });

  const toggleSpecialty = (specialtyId: string) => {
    const current = form.getValues('specialtyIds');
    form.setValue(
      'specialtyIds',
      current.includes(specialtyId) ? current.filter((id) => id !== specialtyId) : [...current, specialtyId],
      { shouldValidate: form.formState.isSubmitted },
    );
  };

  const toggleDistrict = (districtId: string) => {
    const current = form.getValues('districtIds');
    form.setValue(
      'districtIds',
      current.includes(districtId) ? current.filter((id) => id !== districtId) : [...current, districtId],
      { shouldValidate: form.formState.isSubmitted },
    );
  };

  return {
    status: catalog.status,
    errorMessage: catalog.errorMessage,
    reload: catalog.reload,
    profile: catalog.data,
    form,
    save,
    isSaving,
    error,
    photoMessage,
    requestPhotoChange: () => setPhotoMessage('La carga de fotos todavía no está disponible.'),
    toggleSpecialty,
    toggleDistrict,
  };
}

function toFormValues(profile: WorkProfile): WorkProfileValues {
  return {
    specialtyIds: profile.specialties.filter((option) => option.selected).map((option) => option.id),
    districtIds: profile.districts.filter((option) => option.selected).map((option) => option.id),
    experience: profile.experience,
  };
}
