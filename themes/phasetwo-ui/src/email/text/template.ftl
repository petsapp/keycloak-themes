<#ftl output_format="plainText">
<#--
  Plain-text counterpart of html/template.ftl; every text/*.ftl wraps its body in this
  layout. Keep the two in step: the subject as title with a rule beneath it, the body,
  then the footer (company line, copyright, legal links).

  `subject` is set by FreeMarkerAndMustacheEmailTemplateProvider. The footer lines come
  from the same realm attributes and emailFooter* message keys as the HTML footer.
-->
<#assign branding=branding!{}>
<#macro emailLayout>
<#if subject?has_content>
${subject}
${""?left_pad(subject?length, "-")}

</#if>
<#nested>

${""?left_pad(40, "-")}
${branding.footerLine1!realmName}
<#if branding.footerLine2?has_content>
${branding.footerLine2}
<#else>
© ${.now?string('yyyy')} ${realmName}
</#if>
${msg("emailFooterTermsLinkText")}: ${msg("emailFooterTermsUrl")}
${msg("emailFooterPrivacyLinkText")}: ${msg("emailFooterPrivacyUrl")}
</#macro>
