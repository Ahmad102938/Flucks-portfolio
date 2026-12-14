// Preview only: the confirmation with just the required fields and no optional config,
// so every hidden-when-empty section can be checked in `npm run email:dev`.
import ContactConfirmation from "./contact-confirmation";
import { minimalConfig, minimalLead, sampleRefId } from "./components/sample-data";

const MinimalConfirmation = (props: Parameters<typeof ContactConfirmation>[0]) => <ContactConfirmation {...props} />;

MinimalConfirmation.PreviewProps = {
    lead: minimalLead,
    refId: sampleRefId,
    config: minimalConfig,
    related: [],
};

export default MinimalConfirmation;
