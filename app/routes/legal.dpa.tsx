import { useLoaderData, useRouteLoaderData } from "react-router";
import { DPA_TEXT, DPA_VERSION } from "../lib/dpa";
import { dpaEnabled } from "../lib/dpa.server";
export function loader() { return {enabled:dpaEnabled()}; }
export default function DpaDocument() {
 const {enabled}=useLoaderData<typeof loader>();
 const embedded = Boolean(useRouteLoaderData("routes/app"));
 return <main style={{maxWidth:900,margin:"40px auto",padding:"0 24px",lineHeight:1.7}}>
 {!embedded && <a href="https://admin.shopify.com/store/naruto-dev-ts8dqzla/apps/naruto-analytics-2/app">← Back to Today / 返回 Today</a>}
 <h1>Naruto Analytics — Data Processing Agreement</h1>
 <p>Version {DPA_VERSION}. {enabled ? "Review the agreement in your Shopify app to accept." : "Draft for review. Not effective and not available for acceptance."}</p>
 <pre style={{whiteSpace:"pre-wrap",fontFamily:"inherit",overflowWrap:"anywhere"}}>{DPA_TEXT}</pre>
 </main>;
}
