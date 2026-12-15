<#ftl output_format="plainText">
<#import "template.ftl" as layout>
<@layout.emailLayout>
${msg("invitationEmailBody", email, realmName, orgName, inviterName, link)}
</@layout.emailLayout>
