import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  addClassification,
  messageClear,
} from "@/store/classification/classificationSlice";
import React, { useEffect, type FormEvent } from "react";
import toast from "react-hot-toast";
import { LuBicepsFlexed } from "react-icons/lu";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";

export function ClassificationForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { successMessage, errorMessage } = useSelector(
    (state: RootState) => state.classification
  );

  const dispatch = useDispatch<AppDispatch>();

  // INTERFACES
  interface Classification {
    name: string;
    description: string;
  }

  const [classification, setClassification] = React.useState<Classification>({
    name: "",
    description: "",
  });

  const inputHandle = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setClassification((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitClassification = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(
      addClassification({
        name: classification.name,
        description: classification.description,
      })
    );
  };

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
      setClassification({
        name: "",
        description: "",
      });
      dispatch(messageClear());
    } else if (errorMessage) {
      toast.error(errorMessage);
      dispatch(messageClear());
    }
  }, [successMessage, errorMessage, dispatch]);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="flex gap-1 items-center">
            Workout Classification{" "}
            <span>
              <LuBicepsFlexed />
            </span>
          </CardTitle>
          <CardDescription>
            {/* Enter your email below to login to your account */}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submitClassification}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  onChange={inputHandle}
                  value={classification.name}
                  name="name"
                  type="text"
                  placeholder="Name"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Textarea
                  id="description"
                  name="description"
                  onChange={inputHandle}
                  value={classification.description}
                  placeholder="Description"
                />
              </Field>
              <Field>
                <Button type="submit" className="font-bold">
                  Add Classification
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
