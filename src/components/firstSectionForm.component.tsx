import { DescriptionSectionForm } from "./descriptionSectionForm.component";
import { FormButtonFirstSection } from "./formButtonFirstSection.component";
import { TitleSectionForm } from "./titleSectionForm.component";

export const FirstSectionsForm = () => {
  return (
    <div>
      <TitleSectionForm />
      <hr />
      <DescriptionSectionForm />
      <FormButtonFirstSection />
    </div>
  );
};
