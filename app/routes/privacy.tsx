import type { CSSProperties } from "react";
import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [
    { title: "Privacy Policy — Compressio Image Optimizer" },
    {
      name: "description",
      content:
        "Privacy Policy for Compressio Image Optimizer, a Shopify application for image compression and optimization.",
    },
  ];
};

const sectionStyle: CSSProperties = { marginBottom: "28px" };
const headingStyle: CSSProperties = {
  fontSize: "20px",
  fontWeight: 600,
  marginBottom: "12px",
  color: "#111827",
};
const listStyle: CSSProperties = {
  paddingLeft: "20px",
  marginTop: "8px",
  marginBottom: "12px",
};
const listItemStyle: CSSProperties = { marginBottom: "6px" };
const paragraphStyle: CSSProperties = { marginBottom: "12px" };

export default function PrivacyPolicy() {
  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "0 20px 48px",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        color: "#202223",
        lineHeight: "1.65",
        fontSize: "15px",
      }}
    >
      <header style={{ marginBottom: "32px" }}>
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 700,
            marginBottom: "8px",
            color: "#111827",
          }}
        >
          Compressio Image Optimizer Privacy Policy
        </h1>
        <p style={{ color: "#6d7175", fontSize: "14px", margin: 0 }}>
          Last updated: December 31, 2026
        </p>
      </header>

      <section style={sectionStyle}>
        <p style={paragraphStyle}>
          <strong>Compressio Image Optimizer</strong> (&ldquo;the App&rdquo;)
          provides automated and on-demand image compression, format conversion,
          dimension resizing, and original image backup safekeeping (&ldquo;the
          Service&rdquo;) to merchants who use Shopify to power their stores.
          This Privacy Policy describes how personal information is collected,
          used, and shared when you install or use the App in connection with
          your Shopify-supported store.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Personal Information the App Collects</h2>
        <p style={paragraphStyle}>
          When you install the App, we are automatically able to access certain
          types of information from your Shopify account through the following
          Shopify Admin APIs and permissions:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <strong>
              Products API (<code>read_products</code>,{" "}
              <code>write_products</code>):
            </strong>{" "}
            Used to read product titles, product IDs, and product image
            metadata, and to receive <code>products/create</code> and{" "}
            <code>products/update</code> webhooks so newly uploaded product
            images can be optimized.
          </li>
          <li style={listItemStyle}>
            <strong>
              Files API (<code>read_files</code>, <code>write_files</code>):
            </strong>{" "}
            Used to read store media files, create unattached{" "}
            <code>_original</code> backup copies in your Shopify Admin Files
            library, and upload and replace optimized image files in-place via
            Shopify staged uploads.
          </li>
          <li style={listItemStyle}>
            <strong>Shopify Billing API:</strong> Used to check your active app
            subscription status (Free or Pro) and create or cancel recurring
            charges billed directly through Shopify.
          </li>
        </ul>

        <p style={paragraphStyle}>
          Additionally, we collect and store the following information from you
          when you install, authenticate with, or use the App:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <strong>Merchant and Staff Session Information:</strong> Through
            Shopify OAuth authentication (online and offline sessions), we store
            your Shopify store domain, OAuth access tokens and scopes, and the
            Shopify user details of merchants or staff members who open the App
            (user ID, first name, last name, email address, locale, account
            owner status, collaborator status, and email verification status).
          </li>
          <li style={listItemStyle}>
            <strong>Store Configuration and Optimization Metadata:</strong> Your
            selected plan tier, compression usage quota, compression preferences
            (quality preset, PNG-to-WebP conversion, maximum dimensions, and
            auto-compression toggle), Shopify file IDs, backup file IDs, image
            dimensions/formats/file sizes, and background compression job logs.
          </li>
          <li style={listItemStyle}>
            <strong>Support Communications:</strong> Information you voluntarily
            provide when contacting our support team by email, such as your
            name, email address, store domain, and support inquiry details.
          </li>
        </ul>

        <p style={paragraphStyle}>
          <strong>No End-Customer (Buyer) Personal Information:</strong>{" "}
          Compressio Image Optimizer does <strong>not</strong> collect, access,
          store, or track any personal information about your store&rsquo;s
          customers or storefront visitors (including customer names, email
          addresses, shipping/billing addresses, order histories, or payment
          details). The App does not inject scripts, cookies, or tracking pixels
          into your storefront theme.
        </p>

        <p style={paragraphStyle}>
          We collect personal information directly from you, through your
          Shopify account, and using the following technologies:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <strong>&ldquo;Cookies&rdquo;</strong> are data files that are
            placed on your device or computer and often include an anonymous
            unique identifier. We only use essential session and authentication
            cookies required to operate the embedded App inside the Shopify
            Admin. We do not use advertising or cross-site tracking cookies. For
            more information about cookies, and how to disable cookies, visit{" "}
            <a
              href="https://www.allaboutcookies.org"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#005bd3" }}
            >
              https://www.allaboutcookies.org
            </a>
            .
          </li>
          <li style={listItemStyle}>
            <strong>&ldquo;Log files&rdquo;</strong> track technical requests
            occurring on our servers, and collect data including your IP
            address, browser type, Internet service provider, referring/exit
            pages, and date/time stamps for security, debugging, and service
            reliability.
          </li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>How Do We Use Your Personal Information?</h2>
        <p style={paragraphStyle}>
          We use the personal information we collect from you in order to
          provide the Service and to operate the App. Additionally, we use this
          information to:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            Authenticate your store and staff sessions inside Shopify Admin;
          </li>
          <li style={listItemStyle}>
            Compress, resize, convert, back up, and replace your store&rsquo;s
            image files as configured in your settings;
          </li>
          <li style={listItemStyle}>
            Track subscription status, plan eligibility, and compression usage
            quotas;
          </li>
          <li style={listItemStyle}>
            Communicate with you and provide merchant customer support; and
          </li>
          <li style={listItemStyle}>
            Monitor, troubleshoot, optimize, and improve the App&rsquo;s
            performance and reliability.
          </li>
        </ul>
        <p style={paragraphStyle}>
          We do <strong>not</strong> use your personal information for
          behavioural or targeted advertising.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Sharing Your Personal Information</h2>
        <p style={paragraphStyle}>
          We do not sell, rent, or trade your personal information or store data
          to third parties. We share personal information only with trusted
          infrastructure and service providers strictly as necessary to operate
          and deliver the Service:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <strong>Shopify Inc.:</strong> Provides store authentication
            (OAuth), Admin GraphQL APIs, CDN/file storage, app billing, and
            mandatory privacy webhooks.
          </li>
          <li style={listItemStyle}>
            <strong>Railway:</strong> Cloud infrastructure provider hosting the
            App web server and image compression workers.
          </li>
          <li style={listItemStyle}>
            <strong>Supabase:</strong> Managed PostgreSQL database provider
            storing encrypted OAuth sessions, store settings, image optimization
            metadata, and background job records.
          </li>
        </ul>
        <p style={paragraphStyle}>
          Finally, we may also share your Personal Information to comply with
          applicable laws and regulations, to respond to a subpoena, search
          warrant or other lawful request for information we receive, or to
          otherwise protect our rights.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Your Rights</h2>
        <p style={paragraphStyle}>
          If you are a European (EEA or UK) resident, you have the right to
          access personal information we hold about you and to ask that your
          personal information be corrected, updated, or deleted. If you would
          like to exercise this right, please contact us through the contact
          information below.
        </p>
        <p style={paragraphStyle}>
          Additionally, if you are a European resident, we note that we are
          processing your information in order to fulfill contracts we might
          have with you (for example, providing the App and Service you
          installed through Shopify), or otherwise to pursue our legitimate
          business interests listed above. Additionally, please note that your
          information may be transferred outside of Europe, including to the
          United States and other regions where our cloud infrastructure
          providers operate.
        </p>
        <p style={paragraphStyle}>
          Compressio Image Optimizer also supports Shopify&rsquo;s mandatory
          privacy compliance webhooks (<code>customers/data_request</code>,{" "}
          <code>customers/redact</code>, and <code>shop/redact</code>) to
          fulfill automated merchant and customer data privacy requests.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Data Retention</h2>
        <p style={paragraphStyle}>
          We maintain your store settings, session records, and image
          optimization metadata for as long as the App remains installed on your
          Shopify store and as necessary to provide the Service, unless and
          until you ask us to delete this information.
        </p>
        <p style={paragraphStyle}>
          Images downloaded during optimization are processed transiently in
          server memory and are not permanently stored on our servers; both your
          optimized images and <code>_original</code> backup copies remain
          hosted within your Shopify Admin Files library.
        </p>
        <p style={paragraphStyle}>
          When you uninstall Compressio Image Optimizer, your OAuth session
          records are deleted immediately upon receiving Shopify&rsquo;s{" "}
          <code>app/uninstalled</code> webhook, and all remaining store records
          (shop settings, image metadata, job history, and sessions) are
          automatically and permanently deleted upon receiving Shopify&rsquo;s{" "}
          <code>shop/redact</code> webhook (48 hours after uninstallation).
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Changes</h2>
        <p style={paragraphStyle}>
          We may update this privacy policy from time to time in order to
          reflect, for example, changes to our practices or for other
          operational, legal, or regulatory reasons. Any updates will be posted
          on this page with an updated &ldquo;Last updated&rdquo; date.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Contact Us</h2>
        <p style={paragraphStyle}>
          For more information about our privacy practices, if you have
          questions, or if you would like to make a complaint or request access
          to or deletion of your data, please contact us by email at{" "}
          <a
            href="mailto:support@designflowdigitals.com"
            style={{ color: "#005bd3" }}
          >
            support@designflowdigitals.com
          </a>
          .
        </p>
        <p style={{ ...paragraphStyle, marginBottom: 0 }}>
          <strong>Compressio Image Optimizer</strong>
          <br />
          DesignFlow Digitals
        </p>
      </section>

      <footer
        style={{
          marginTop: "48px",
          paddingTop: "24px",
          borderTop: "1px solid #e1e3e5",
          color: "#6d7175",
          fontSize: "14px",
          textAlign: "center",
        }}
      >
        &copy; 2026 Compressio Image Optimizer (DesignFlow Digitals). All rights
        reserved.
      </footer>
    </main>
  );
}
