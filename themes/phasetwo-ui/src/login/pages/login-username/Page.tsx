/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.20.
 * To relinquish ownership and restore this file to its original content, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/login-username/Page.tsx" --revert
 */

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useRef, useState } from "react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { WebAuthnConditionalUI } from '@/login/components/WebAuthnConditionalUi';
import { useI18n } from "@/login/i18n";
import { useKcContext } from "@/login/KcContext";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { assert } from "tsafe/assert";
import { Template } from "../../components/Template";
import { SocialProviders } from "../login/SocialProviders";

export function Page() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "login-username.ftl");

    const {
        social,
        realm,
        url,
        usernameHidden,
        login,
        registrationDisabled,
        messagesPerField,
        enableWebAuthnConditionalUI,
    } = kcContext;

    const { msg, msgStr } = useI18n();

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    // The legacy client-side progressive login already asked for the email and
    // forwards it as login_hint, so skip this step for that request only. The
    // check is on the browser URL: only the client's original authorization
    // request lands on /protocol/openid-connect/auth. Re-renders after a
    // validation error, "Restart login" or a failed IdP login come from
    // /login-actions/*, so the user can still see and change the email there.
    // Keep this until the client-side progressive login is removed.
    const autoSubmitForwardedHint =
        !usernameHidden &&
        !!login.username &&
        kcContext.message === undefined &&
        !messagesPerField.existsError("username") &&
        window.location.pathname.endsWith("/protocol/openid-connect/auth") &&
        new URLSearchParams(window.location.search).get("login_hint")?.trim() === login.username;

    useEffect(() => {
        if (!autoSubmitForwardedHint) return;
        setIsLoginButtonDisabled(true);
        formRef.current?.submit();
    }, [autoSubmitForwardedHint]);


    return (
        <Template
            displayMessage={!messagesPerField.existsError("username")}
            displayInfo={
                realm.password && realm.registrationAllowed && !registrationDisabled
            }
            infoNode={
                <div id="kc-registration" className="text-center text-sm">
                    <span>
                        {msg("noAccount")}{" "}
                        <a
                            className="underline underline-offset-4 "
                            tabIndex={8}
                            href={url.registrationUrl}
                        >
                            {msg("doRegister")}
                        </a>
                    </span>
                </div>
            }
            headerNode={msg("doLogIn")}
            socialProvidersNode={realm.password && social !== undefined && <SocialProviders />}
        >
            <div>
                {realm.password && (
                    <form
                        ref={formRef}
                        id="kc-form-login"
                        className="space-y-4"
                        onSubmit={() => {
                            setIsLoginButtonDisabled(true);
                            return true;
                        }}
                        action={url.loginAction}
                        method="post"
                    >
                        {!usernameHidden && (
                            <Field>
                                <FieldLabel htmlFor="username">
                                    {!realm.loginWithEmailAllowed
                                        ? msg("username")
                                        : !realm.registrationEmailAsUsername
                                            ? msg("usernameOrEmail")
                                            : msg("email")}
                                </FieldLabel>
                                <Input
                                    tabIndex={2}
                                    type="text"
                                    id="username"
                                    defaultValue={login.username ?? ""}
                                    name="username"
                                    autoFocus
                                    className="autofill:bg-background"
                                    autoComplete={enableWebAuthnConditionalUI ? "username webauthn" : "username"}
                                    aria-invalid={messagesPerField.existsError(
                                        "username"
                                    )}
                                />
                                {messagesPerField.existsError("username") && (
                                    <FieldError>
                                        <span
                                            id="input-error"
                                            aria-live="polite"
                                            dangerouslySetInnerHTML={{
                                                __html: kcSanitize(
                                                    messagesPerField.getFirstError(
                                                        "username"
                                                    )
                                                )
                                            }}
                                        />
                                    </FieldError>
                                )}
                            </Field>
                        )}

                        {realm.rememberMe && !usernameHidden && (
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    tabIndex={3}
                                    id="rememberMe"
                                    name="rememberMe"
                                    value="on"
                                    defaultChecked={!!login.rememberMe}
                                />
                                <Label
                                    htmlFor="rememberMe"
                                    className="text-sm font-medium cursor-pointer"
                                >
                                    {msg("rememberMe")}
                                </Label>
                            </div>
                        )}

                        <Button
                            disabled={isLoginButtonDisabled}
                            className="w-full"
                            name="login"
                            type="submit"
                            tabIndex={4}
                        >
                            {msgStr("doLogIn")}
                        </Button>
                    </form>
                )}

                {kcContext.enableWebAuthnConditionalUI && <WebAuthnConditionalUI
                    isUserIdentified={kcContext.isUserIdentified}
                    challenge={kcContext.challenge}
                    rpId={kcContext.rpId}
                    userVerification={kcContext.userVerification}
                    createTimeout={kcContext.createTimeout}
                    authenticators={kcContext.authenticators?.authenticators}
                    loginAction={kcContext.url.loginAction} />}
            </div>
        </Template>
    );
}
