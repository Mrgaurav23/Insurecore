const now = "2026-12-14";

export const modules = {
  products: [
    { id:"PRD-001", name:"SecureLife Term", category:"Life", basePremium:12500, status:"Active" },
    { id:"PRD-002", name:"HealthShield Plus", category:"Health", basePremium:8900, status:"Active" },
    { id:"PRD-003", name:"Motor Protect", category:"Motor", basePremium:6400, status:"Active" }
  ],
  coverage: [
    { id:"COV-001", product:"SecureLife Term", name:"Life cover", limit:5000000, deductible:0, status:"Active" },
    { id:"COV-002", product:"HealthShield Plus", name:"Hospitalization", limit:1000000, deductible:10000, status:"Active" },
    { id:"COV-003", product:"Motor Protect", name:"Own damage", limit:500000, deductible:5000, status:"Active" }
  ],
  quotes: [
    { id:"Q-1001", customer:"Aarav Sharma", product:"SecureLife Term", sumInsured:5000000, premium:12500, status:"Quoted" },
    { id:"Q-1002", customer:"Meera Patel", product:"HealthShield Plus", sumInsured:1000000, premium:8900, status:"Under Review" }
  ],
  policies: [
    { id:"POL-2001", policyholder:"Aarav Sharma", product:"SecureLife Term", startDate:"2026-01-01", endDate:"2026-12-31", premium:12500, status:"Active" },
    { id:"POL-2002", policyholder:"Meera Patel", product:"HealthShield Plus", startDate:"2026-03-01", endDate:"2027-02-28", premium:8900, status:"Active" },
    { id:"POL-2003", policyholder:"Rohan Verma", product:"Motor Protect", startDate:"2025-01-01", endDate:"2025-12-31", premium:6400, status:"Expired" }
  ],
  endorsements: [
    { id:"END-3001", policy:"POL-2001", type:"Address Change", requestedOn:"2026-11-20", status:"Pending" }
  ],
  renewals: [
    { id:"REN-4001", policy:"POL-2003", dueDate:"2026-12-20", proposedPremium:6700, status:"Due" }
  ],
  claims: [
    { id:"CLM-5001", policy:"POL-2002", claimant:"Meera Patel", claimType:"Medical", claimAmount:85000, submittedOn:"2026-11-28", status:"Under Review" },
    { id:"CLM-5002", policy:"POL-2001", claimant:"Aarav Sharma", claimType:"Life", claimAmount:250000, submittedOn:"2026-12-02", status:"Submitted" }
  ],
  evidence: [
    { id:"EVD-6001", claim:"CLM-5001", documentName:"Hospital Invoice.pdf", documentType:"Invoice", uploadedOn:"2026-11-28", status:"Received" },
    { id:"EVD-6002", claim:"CLM-5001", documentName:"Discharge Summary.pdf", documentType:"Medical Record", uploadedOn:"2026-11-28", status:"Verified" }
  ],
  assessments: [
    { id:"ASM-7001", claim:"CLM-5001", assessor:"Claims Officer", eligibleAmount:75000, recommendation:"Approve", status:"Completed" },
    { id:"ASM-7002", claim:"CLM-5002", assessor:"Underwriter", eligibleAmount:0, recommendation:"Pending Review", status:"In Progress" }
  ],
  appeals: [
    { id:"APL-8001", claim:"CLM-5001", reason:"Request for reassessment", submittedOn:"2026-12-05", status:"Open" }
  ],
  settlements: [
    { id:"SET-9001", claim:"CLM-5001", amount:75000, paymentReference:"SIM-PAY-001", settledOn:"2026-12-10", status:"Approved" }
  ],
  audit: [
    { id:"AUD-0001", actor:"System", action:"Sample workspace initialized", entity:"Workspace", entityId:"INSURECORE", timestamp:"2026-12-14 09:00", outcome:"Success" },
    { id:"AUD-0002", actor:"Claims Officer", action:"Evidence verified", entity:"Evidence", entityId:"EVD-6002", timestamp:"2026-12-14 09:05", outcome:"Success" }
  ]
};

export const columns = {
  products:["id","name","category","basePremium","status"],
  coverage:["id","product","name","limit","deductible","status"],
  quotes:["id","customer","product","sumInsured","premium","status"],
  policies:["id","policyholder","product","startDate","endDate","premium","status"],
  endorsements:["id","policy","type","requestedOn","status"],
  renewals:["id","policy","dueDate","proposedPremium","status"],
  claims:["id","policy","claimant","claimType","claimAmount","submittedOn","status"],
  evidence:["id","claim","documentName","documentType","uploadedOn","status"],
  assessments:["id","claim","assessor","eligibleAmount","recommendation","status"],
  appeals:["id","claim","reason","submittedOn","status"],
  settlements:["id","claim","amount","paymentReference","settledOn","status"],
  audit:["id","actor","action","entity","entityId","timestamp","outcome"]
};

export const labels = {
  products:"Products", coverage:"Coverage", quotes:"Quotes", policies:"Policies",
  endorsements:"Endorsements", renewals:"Renewals", claims:"Claims", evidence:"Evidence",
  assessments:"Assessments", appeals:"Appeals", settlements:"Settlements", audit:"Audit Trail"
};

export function getCollection(moduleName) {
  return modules[moduleName] || null;
}
export function createRecord(moduleName, payload) {
  const collection = getCollection(moduleName);
  if (!collection) return null;
  const id = payload.id || `${moduleName.slice(0,3).toUpperCase()}-${Date.now().toString().slice(-6)}`;
  if (collection.some(item => item.id === id)) return { error:"A record with this ID already exists." };
  const record = { ...payload, id };
  collection.unshift(record);
  modules.audit.unshift({ id:`AUD-${Date.now().toString().slice(-6)}`, actor:"Workspace User", action:`Created ${moduleName} record`, entity:moduleName, entityId:id, timestamp:new Date().toISOString(), outcome:"Success" });
  return record;
}
export function updateRecord(moduleName, id, payload) {
  const collection = getCollection(moduleName);
  if (!collection) return null;
  const index = collection.findIndex(item => item.id === id);
  if (index < 0) return undefined;
  collection[index] = { ...collection[index], ...payload, id };
  modules.audit.unshift({ id:`AUD-${Date.now().toString().slice(-6)}`, actor:"Workspace User", action:`Updated ${moduleName} record`, entity:moduleName, entityId:id, timestamp:new Date().toISOString(), outcome:"Success" });
  return collection[index];
}
export function deleteRecord(moduleName, id) {
  const collection = getCollection(moduleName);
  if (!collection) return null;
  const index = collection.findIndex(item => item.id === id);
  if (index < 0) return undefined;
  const [removed] = collection.splice(index, 1);
  modules.audit.unshift({ id:`AUD-${Date.now().toString().slice(-6)}`, actor:"Workspace User", action:`Deleted ${moduleName} record`, entity:moduleName, entityId:id, timestamp:new Date().toISOString(), outcome:"Success" });
  return removed;
}
