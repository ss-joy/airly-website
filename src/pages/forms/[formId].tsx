import { getFormById } from "actions/forms.action";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "store/hooks";

import dynamic from "next/dynamic";

const ResponseForm = dynamic(() => import("../../ui/forms/ResponseForm"), {
  ssr: false,
});

const FormPage = () => {
  const router = useRouter();
  const formId = router.query.formId;

  const { form, loading: isLoading } = useAppSelector((state) => state.forms);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!formId) return;
    dispatch(getFormById(formId));
  }, [formId, dispatch]);

  return (
    <ResponseForm form={form} formId={formId as string} isLoading={isLoading} />
  );
};

export default FormPage;
