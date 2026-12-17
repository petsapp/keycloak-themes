<#--
  This file has been claimed for ownership from @keycloakify/email-native version 260007.0.0.
  To relinquish ownership and restore this file to its original content, run the following command:

  $ npx keycloakify own --path "email/html/template.ftl" --revert

  Branding variables are read from realm attributes via the `branding` map,
  populated by DefaultAttributesBuilderProvider from the following realm attributes:
    _providerConfig.assets.logo.base64  → branding.logoLight  (data URI; also drives CID attachment;
                                          unset, the sender attaches the bundled PetsApp default logo)
    _providerConfig.assets.email.footer.line1 → branding.footerLine1  (default: realm name)
    _providerConfig.assets.email.footer.line2 → branding.footerLine2  (default: © <year> <realm name>)

  The email's subject is rendered as its title under the logo, followed by a divider. The
  `subject` attribute is set by FreeMarkerAndMustacheEmailTemplateProvider; the title is
  skipped when it is absent.

  The footer sits below the card: those two lines, then the legal links. Their text and
  URLs are the emailFooter* message keys, so a realm can replace them through realm
  localization texts.

  Colors come from branding.theme, the shared brand tokens under
  _providerConfig.assets.theme.v2.* resolved by LoginThemeCss -- the same code the login
  page uses, so the two cannot drift. Email clients do not support CSS variables, so the
  values are interpolated into inline styles here.

  Only tokens the realm has explicitly set are passed, so the defaults below stand for
  an unbranded realm. They deliberately differ from the login palette (a near-black
  button rather than the login blue), which is why the resolved defaults are not used.

  Light only: dark-mode support across email clients is too inconsistent to target, so
  no dark<Token> override is read here and the template carries no dark variant.

  Each lookup is parenthesised -- (branding.theme.primary)!'#171717' -- so a realm with
  no tokens at all does not error on the missing intermediate map.

  Inline styles stick to CSS that Gmail's sanitizer parses: rgba(r,g,b,a) and 6-digit
  hex only, no space-separated rgb(0 0 0/0.1) or #rrggbbaa. Gmail drops the whole style
  attribute when one value fails to parse, which removed the card background, radius,
  padding and shadow at once.
  -->
  <#assign branding=branding!{}>
    <#macro emailLayout>
      <html>

      <body style="background-color:${(branding.theme.muted)!'#f2f2f2'};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Ubuntu,sans-serif;color:${(branding.theme.foreground)!'#1a1a1a'}">
        <style>
        a.btn {
          color: ${(branding.theme.primaryForeground)!'#fafafa'};
          padding: 8px 20px;
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          text-decoration: none;
          border-radius: ${(branding.theme.radius)!'0.65rem'};
          background-color: ${(branding.theme.primary)!'#171717'};
          display: inline-block;
        }
        </style>
        <div style="table-layout:fixed;width:100%;padding-top:30px;">
          <div style="margin:0 auto;max-width:600px">
            <!--[if mso]
><table align="center" width="600" style="border-spacing:0;width:600px;" role="presentation"><tr><td><![endif]
-->
            <table align="center" width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0"
              style="max-width:576px;background-color:${(branding.theme.background)!'#ffffff'};border-radius:${(branding.theme.radius)!'0.65rem'};color:${(branding.theme.foreground)!'#1a1a1a'};margin:0 auto;margin-bottom:24px;padding:48px 0 16px;width:100%;box-shadow:0 1px 3px 0 rgba(0,0,0,0.1),0 1px 2px -1px rgba(0,0,0,0.1);"
              id="emailContainer">
              <tbody>
                <tr style="width:100%">
                  <td align="center">
                    <table align="center" width="100%" style="padding:0 48px" border="0" cellpadding="0" cellspacing="0" role="presentation">
                      <tbody>
                        <tr>
                          <td style="color:${(branding.theme.foreground)!'#1a1a1a'};">
                            <img alt="Logo" src="cid:logoLight" style="border:none;display:block;outline:none;text-decoration:none;max-width:160px;max-height:60px;width:auto;height:auto;margin:0 auto;margin-bottom:24px;">
                            <#if subject?has_content>
                              <h1 style="margin:0;font-size:20px;font-weight:700;line-height:1.3;text-align:center;color:${(branding.theme.foreground)!'#1a1a1a'};">${subject}</h1>
                              <table width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:24px 0 8px;">
                                <tbody>
                                  <tr>
                                    <td style="border-top:1px solid ${(branding.theme.border)!'#e8e8e8'};font-size:0;line-height:0;">&nbsp;</td>
                                  </tr>
                                </tbody>
                              </table>
                            </#if>
                            <#nested>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
            <#assign footerText=(branding.theme.mutedForeground)!'#666666'>
            <#assign footerLink=(branding.theme.primary)!'#2d6aef'>
            <table align="center" width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0" style="max-width:576px;margin:0 auto;margin-bottom:64px;width:100%;">
              <tbody>
                <tr>
                  <td style="padding:0 0 24px;">
                    <p style="font-size:11px;line-height:1.3;margin:0;margin-bottom:5px;color:${footerText};">
                      ${branding.footerLine1!(realmName!realm.displayName!realm.name)}
                    </p>
                    <p style="font-size:11px;line-height:1.3;margin:0;margin-bottom:5px;color:${footerText};">
                      <#if branding.footerLine2?has_content>
                        ${branding.footerLine2}
                      <#else>
                        &copy; ${.now?string('yyyy')} ${realmName!realm.displayName!realm.name}
                      </#if>
                    </p>
                    <p style="font-size:11px;line-height:1.3;margin:0;color:${footerText};">
                      <a href="${msg("emailFooterTermsUrl")}" style="color:${footerLink};text-decoration:none;" target="_blank">${msg("emailFooterTermsLinkText")}</a>
                      <span style="padding:0 6px;color:${footerText};">&middot;</span>
                      <a href="${msg("emailFooterPrivacyUrl")}" style="color:${footerLink};text-decoration:none;" target="_blank">${msg("emailFooterPrivacyLinkText")}</a>
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
            <!--[if mso]
></td></tr></table><![endif]
-->
          </div>
        </div>
      </body>

      </html>
    </#macro>
    <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">