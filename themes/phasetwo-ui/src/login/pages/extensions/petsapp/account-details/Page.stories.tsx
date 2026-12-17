import { createKcPageStory, type Meta, type StoryObj } from "../../../../mocks/KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "petsapp-account-details.ftl" });

const meta = {
    title: "extensions/petsapp/petsapp-account-details.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        kcContext: {
            accountDetails: {}
        }
    }
};

export const WithPhoneNumberError: Story = {
    args: {
        kcContext: {
            accountDetails: {
                postcode: "SW1A 1AA",
                phoneNumber: "020 7946 0000",
                phoneNumberCountryCode: "GB"
            },
            messagesPerField: {
                existsError: (field: string) => field === "phoneNumber",
                getFirstError: () => "Please enter a mobile number."
            }
        }
    }
};

export const WithServiceUnavailable: Story = {
    args: {
        kcContext: {
            accountDetails: {
                postcode: "D02 X285",
                phoneNumber: "085 123 4567",
                phoneNumberCountryCode: "IE"
            },
            message: {
                type: "error",
                summary: "We couldn't set up your account right now. Please try again."
            },
            messagesPerField: {
                exists: (field: string) => field === "global"
            }
        }
    }
};
