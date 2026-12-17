import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useState } from "react";
import { assert } from "tsafe/assert";
import { Template } from "../../../../components/Template";
import { useI18n } from "../../../../i18n";
import { useKcContext } from "../../../../KcContext";

const DEFAULT_COUNTRY_CODE = "GB";

/** ISO 3166-1 alpha-2 codes offered for the mobile number, with their dialling codes. */
const COUNTRIES: { code: string; dialCode: string }[] = [
    { code: "GB", dialCode: "+44" },
    { code: "IE", dialCode: "+353" },
    { code: "US", dialCode: "+1" },
];

export function Page() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "petsapp-account-details.ftl");

    const { msg, msgStr } = useI18n();

    const { url, messagesPerField, accountDetails, locale } = kcContext;

    const [postcode, setPostcode] = useState(accountDetails?.postcode ?? "");
    const [phoneNumber, setPhoneNumber] = useState(
        accountDetails?.phoneNumber ?? "",
    );
    const [countryCode, setCountryCode] = useState(
        accountDetails?.phoneNumberCountryCode || DEFAULT_COUNTRY_CODE,
    );

    const regionNames = new Intl.DisplayNames(
        [locale?.currentLanguageTag ?? "en", "en"],
        { type: "region" },
    );

    const countries = COUNTRIES.some(({ code }) => code === countryCode)
        ? COUNTRIES
        : [...COUNTRIES, { code: countryCode, dialCode: "" }];

    const isFormSubmittable =
        postcode.trim() !== "" && phoneNumber.trim() !== "";

    return (
        <Template
            displayRequiredFields
            headerNode={msg("petsappAccountDetailsTitle")}
            displayMessage={messagesPerField.exists("global")}
        >
            <form
                id="kc-petsapp-account-details-form"
                className="space-y-4"
                action={url.loginAction}
                method="post"
            >
                <p className="text-sm text-muted-foreground">
                    {msg("petsappAccountDetailsInstruction")}
                </p>

                <Field
                    data-invalid={
                        messagesPerField.existsError("postcode")
                            ? "true"
                            : undefined
                    }
                >
                    <FieldLabel htmlFor="postcode">
                        {msg("petsappPostcode")} *
                    </FieldLabel>
                    <Input
                        id="postcode"
                        name="postcode"
                        type="text"
                        autoComplete="postal-code"
                        autoFocus
                        value={postcode}
                        onChange={event => setPostcode(event.target.value)}
                        aria-required="true"
                        aria-invalid={messagesPerField.existsError("postcode")}
                        aria-describedby={
                            messagesPerField.existsError("postcode")
                                ? "input-error-postcode"
                                : undefined
                        }
                    />
                    {messagesPerField.existsError("postcode") && (
                        <FieldError id="input-error-postcode" aria-live="polite">
                            <span
                                dangerouslySetInnerHTML={{
                                    __html: kcSanitize(
                                        messagesPerField.getFirstError("postcode"),
                                    ),
                                }}
                            />
                        </FieldError>
                    )}
                </Field>

                <Field
                    data-invalid={
                        messagesPerField.existsError("phoneNumber")
                            ? "true"
                            : undefined
                    }
                >
                    <FieldLabel htmlFor="phoneNumber">
                        {msg("petsappPhoneNumber")} *
                    </FieldLabel>
                    <div className="flex gap-2">
                        <Select value={countryCode} onValueChange={setCountryCode}>
                            <SelectTrigger
                                id="phoneNumberCountryCode"
                                className="w-36 shrink-0"
                                aria-label={msgStr("petsappPhoneNumberCountryCode")}
                            >
                                <SelectValue
                                    placeholder={msgStr(
                                        "petsappPhoneNumberCountryCode",
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                {countries.map(({ code, dialCode }) => (
                                    <SelectItem key={code} value={code}>
                                        {regionNames.of(code) ?? code}
                                        {dialCode !== "" && ` (${dialCode})`}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                            <input
                                type="hidden"
                                name="phoneNumberCountryCode"
                                value={countryCode}
                            />
                        </Select>
                        <Input
                            id="phoneNumber"
                            name="phoneNumber"
                            type="tel"
                            autoComplete="tel-national"
                            value={phoneNumber}
                            onChange={event => setPhoneNumber(event.target.value)}
                            aria-required="true"
                            aria-invalid={messagesPerField.existsError(
                                "phoneNumber",
                            )}
                            aria-describedby={
                                messagesPerField.existsError("phoneNumber")
                                    ? "input-error-phoneNumber"
                                    : undefined
                            }
                        />
                    </div>
                    {messagesPerField.existsError("phoneNumber") && (
                        <FieldError
                            id="input-error-phoneNumber"
                            aria-live="polite"
                        >
                            <span
                                dangerouslySetInnerHTML={{
                                    __html: kcSanitize(
                                        messagesPerField.getFirstError(
                                            "phoneNumber",
                                        ),
                                    ),
                                }}
                            />
                        </FieldError>
                    )}
                </Field>

                <Button
                    className="w-full"
                    type="submit"
                    id="kc-submit"
                    disabled={!isFormSubmittable}
                >
                    {msgStr("doSubmit")}
                </Button>
            </form>
        </Template>
    );
}
