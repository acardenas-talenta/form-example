import { Provider } from "react-redux";
import "./App.css";
import { store } from "./store";
import { StepForm } from "./components/stepForm.component";
import type { FormSectionsKeys } from "./form.types";
import { FirstSectionsForm } from "./components/firstSectionForm.component";
import { SecondSectionsForm } from "./components/secondSectionForm.component";
import { Fragment } from "react/jsx-runtime";
import { ThirdSectionsForm } from "./components/thirdSectionForm.component";

const sections: FormSectionsKeys[] = ["first", "second", "thrid"];

function App() {
  return (
    <Provider store={store}>
      <div>
        <h2>Form dynamic</h2>
        <StepForm initialSteps={sections} initialStep="first">
          {({ currentStep }) => {
            switch (currentStep) {
              case "first":
                return <FirstSectionsForm />;
              case "second":
                return <SecondSectionsForm />;
              case "thrid":
                return <ThirdSectionsForm />;
              default:
                return <Fragment />;
            }
          }}
        </StepForm>
      </div>
    </Provider>
  );
}

export default App;
