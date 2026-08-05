// import React, { useState } from 'react';
// import { Modal, Button, Checkbox, Tag, Spin, message, Typography, Space } from 'antd';
// import { BulbOutlined, CheckCircleOutlined } from '@ant-design/icons';

// const { Text, Title } = Typography;

// // 1. Types Define Kar Do
// export interface ScriptStep {
//   transactionName: string;
//   testStep: string;
//   objectName: string;
//   action: string;
//   parameter: string | number;
//   locatorTypes: string;
//   selector: string;
// }

// interface AIRefactorResponse {
//   cleanedSteps: ScriptStep[];
//   changesMadeSummary: string[];
//   userSuggestions: {
//     id: string;
//     question: string;
//     actionType: string;
//   }[];
// }

// interface AIRefactorModalProps {
//   currentSteps: ScriptStep[];
//   onApplyRefactoredSteps: (updatedSteps: ScriptStep[]) => void;
// }

// // ⚠️ API KEY KO REACT ENV VARIABLE SE UTHAO YA DIRECT BHI REPLACEMENT KAR SAKTE HO
// // Free Groq API Key console.groq.com se mil jayegi
// const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY || "YOUR_GROQ_API_KEY_HERE";

// export const AIRefactorModal: React.FC<AIRefactorModalProps> = ({
//   currentSteps,
//   onApplyRefactoredSteps,
// }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [aiResult, setAiResult] = useState<AIRefactorResponse | null>(null);
//   const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

//   // Direct Frontend AI Call Function
//   const runAIRefactor = async () => {
//     setLoading(true);
//     setIsOpen(true);

//     const systemPrompt = `
// You are an expert Test Automation AI Engineer.
// Analyze the provided test automation script JSON steps and refactor them:
// 1. **Optimize Selectors**: Replace dynamic/ugly XPaths or raw classes (like //div[@class='_1wE2Px']) with robust, unique, readable selectors.
// 2. **Standardize Transaction Names**: Convert vague names (like 'New_Flipkart_122') into clean, professional action names (like 'Search_Product_Flipkart').
// 3. **Remove Duplicates**: Clean redundant steps.
// 4. **Interactive Suggestions**: Identify optional enhancements and frame them as questions for the user.

// STRICT REQUIREMENT: Respond ONLY with a valid raw JSON object matching this TypeScript structure:
// {
//   "cleanedSteps": [ /* array of updated script steps matching input structure */ ],
//   "changesMadeSummary": [ "Short bullet point summary of changes made" ],
//   "userSuggestions": [
//     {
//       "id": "opt_convert_wait",
//       "question": "Found fixed ThinkTime steps. Convert them to dynamic WaitForElement steps?",
//       "actionType": "CONVERT_THINKTIME"
//     }
//   ]
// }
// `;

//     try {
//       // Direct API Call from Frontend
//       const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
//         method: "POST",
//         headers: {
//           "Authorization": `Bearer ${GROQ_API_KEY}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           model: "llama-3.3-70b-versatile",
//           messages: [
//             { role: "system", content: systemPrompt },
//             { role: "user", content: JSON.stringify(currentSteps) },
//           ],
//           response_format: { type: "json_object" },
//           temperature: 0.2,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to get response from Groq API");
//       }

//       const data = await response.json();
//       const parsedData: AIRefactorResponse = JSON.parse(data.choices[0].message.content);
      
//       setAiResult(parsedData);
//     } catch (error) {
//       console.error("AI Error:", error);
//       message.error("AI Refactoring failed! API Key verify kar lo bhai.");
//       setIsOpen(false);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleApply = () => {
//     if (!aiResult) return;

//     let finalSteps = [...aiResult.cleanedSteps];

//     // Agar user ne koi optional suggestion select kiya hai toh apply karo
//     if (selectedOptions.includes("opt_convert_wait")) {
//       finalSteps = finalSteps.map(step => {
//         if (step.action === "ThinkTime") {
//           return { ...step, action: "WaitForElement", parameter: 3000 };
//         }
//         return step;
//       });
//     }

//     onApplyRefactoredSteps(finalSteps);
//     message.success("Script successfully refactored and updated!");
//     setIsOpen(false);
//     setAiResult(null);
//   };

//   return (
//     <>
//       <Button
//         type="primary"
//         icon={<BulbOutlined />}
//         onClick={runAIRefactor}
//         className="btn-primary-action"
//       >
//         Auto Clean with AI
//       </Button>

//       <Modal
//         title={
//           <Space>
//             <BulbOutlined style={{ color: "var(--db-accent)", fontSize: "20px" }} />
//             <Text strong style={{ color: "var(--db-text-main)", fontSize: "16px" }}>
//               AI Script Copilot & Refactor
//             </Text>
//           </Space>
//         }
//         open={isOpen}
//         onCancel={() => setIsOpen(false)}
//         onOk={handleApply}
//         okText="Apply Optimizations"
//         okButtonProps={{ disabled: loading || !aiResult }}
//         width={650}
//       >
//         {loading ? (
//           <div style={{ textAlign: "center", padding: "40px 0" }}>
//             <Spin size="large" />
//             <Title level={5} style={{ marginTop: 16, color: "var(--db-text-main)" }}>
//               Analyzing XPaths, Transaction Names & Deduplicating...
//             </Title>
//             <Text style={{ color: "var(--db-text-muted)" }}>
//               Optimizing steps without breaking execution flow.
//             </Text>
//           </div>
//         ) : aiResult ? (
//           <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
//             {/* 1. Changes Summary */}
//             <div>
//               <Text strong style={{ color: "var(--db-text-main)", display: "block", marginBottom: 8 }}>
//                 ✅ Auto Fixes Prepared:
//               </Text>
//               <div style={{ background: "var(--db-table-header)", padding: 12, borderRadius: 8 }}>
//                 {aiResult.changesMadeSummary.map((item, index) => (
//                   <div key={index} style={{ marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
//                     <CheckCircleOutlined style={{ color: "var(--status-success)" }} />
//                     <Text style={{ color: "var(--db-text-main)", fontSize: 13 }}>{item}</Text>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* 2. Interactive Questions for User */}
//             {aiResult.userSuggestions && aiResult.userSuggestions.length > 0 && (
//               <div>
//                 <Text strong style={{ color: "var(--db-text-main)", display: "block", marginBottom: 8 }}>
//                   ❓ Additional Optional Actions:
//                 </Text>
//                 <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
//                   {aiResult.userSuggestions.map((opt) => (
//                     <Checkbox
//                       key={opt.id}
//                       onChange={(e) => {
//                         if (e.target.checked) setSelectedOptions([...selectedOptions, opt.id]);
//                         else setSelectedOptions(selectedOptions.filter(id => id !== opt.id));
//                       }}
//                       style={{ color: "var(--db-text-main)" }}
//                     >
//                       {opt.question}
//                     </Checkbox>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         ) : null}
//       </Modal>
//     </>
//   );
// };

'use client';

import React, { useState } from 'react';
import { Modal, Button, Checkbox, Spin, message, Typography, Space } from 'antd';
import { ExperimentOutlined, CheckCircleOutlined, BulbOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

export interface ScriptStep {
  id?: string | number;
  step?: string | number;
  testCaseName?: string;
  testCasesName?: string;
  action?: string;
  parameter?: string | number;
  locator?: string;
  selector?: string;
  objectName?: string;
  request?: string;
  elementToWait?: string;
  timeout?: number;
  [key: string]: any;
}

interface AIRefactorResponse {
  cleanedSteps: ScriptStep[];
  changesMadeSummary: string[];
  userSuggestions: {
    id: string;
    question: string;
    actionType: string;
  }[];
}

interface AIRefactorModalProps {
  currentSteps: ScriptStep[];
  onApplyRefactoredSteps: (updatedSteps: ScriptStep[]) => void;
}

const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY || process.env.REACT_APP_GROQ_API_KEY || "YOUR_GROQ_API_KEY_HERE";

export const AIRefactorModal: React.FC<AIRefactorModalProps> = ({
  currentSteps,
  onApplyRefactoredSteps,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIRefactorResponse | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const runAIRefactor = async () => {
    if (!currentSteps || currentSteps.length === 0) {
      message.warning("AI Clean karne ke liye table me kam se kam 1 step hona zaroori hai!");
      return;
    }

    if (!GROQ_API_KEY || GROQ_API_KEY.includes("YOUR_GROQ_API_KEY")) {
      message.error("Groq API Key invalid ya missing hai. Please .env file check karein.");
      return;
    }

    setLoading(true);
    setIsOpen(true);

    // 🛑 FIX FOR 413 TOO LARGE: Heavy fields hata kar sirf core attributes bhejte hain
    const sanitizedSteps = currentSteps.slice(0, 80).map((s, index) => ({
      index: index + 1,
      id: s.id,
      step: s.step || index + 1,
      action: s.action || "Click",
      selector: s.selector || "",
      locator: s.locator || s.elementIdentifier || "xpath",
      objectName: s.objectName || "",
      testCaseName: s.testCaseName || s.testCasesName || "",
      request: s.request || "",
      parameter: s.parameter || ""
    }));

    const systemPrompt = `
You are an expert Performance Test Automation AI Engineer.
Refactor the provided script JSON steps:
1. Optimize Selectors: Replace dynamic/flaky XPaths or raw ugly classes with robust, readable XPaths/CSS selectors.
2. Standardize Object & Action Names: Convert vague objectName/testCaseName into clean professional names.
3. Keep structural metadata (like 'id', 'step', 'index') intact so we can map them back.

STRICT REQUIREMENT: Respond ONLY with a valid JSON matching this schema:
{
  "cleanedSteps": [ /* array of refactored steps with same schema */ ],
  "changesMadeSummary": [ "Bullet points of changes made" ],
  "userSuggestions": [
    {
      "id": "opt_convert_wait",
      "question": "Found fixed ThinkTime steps. Convert them to dynamic WaitForElement steps?",
      "actionType": "CONVERT_THINKTIME"
    }
  ]
}
`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: JSON.stringify(sanitizedSteps) },
          ],
          response_format: { type: "json_object" },
          temperature: 0.2,
        }),
      });

      if (!response.ok) {
        if (response.status === 413) {
          throw new Error("Payload size exceeds Groq limit. Directing too many steps at once.");
        }
        throw new Error(`Groq API responded with status ${response.status}`);
      }

      const data = await response.json();
      const parsedData: AIRefactorResponse = JSON.parse(data.choices[0].message.content);
      
      setAiResult(parsedData);
    } catch (error: any) {
      console.error("AI Error:", error);
      message.error(`AI Refactoring failed: ${error.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!aiResult) return;

    // Original steps preserve karke upgraded properties merge karte hain
    let finalCleaned = aiResult.cleanedSteps;

    if (selectedOptions.includes("opt_convert_wait")) {
      finalCleaned = finalCleaned.map(step => {
        if (step.action === "ThinkTime") {
          return { ...step, action: "WaitForElement", timeout: 3000 };
        }
        return step;
      });
    }

    // Merge with original full items (to preserve any non-sanitized fields)
    const mergedSteps = currentSteps.map((origStep, idx) => {
      const aiMatch = finalCleaned.find(c => c.id === origStep.id || c.index === idx + 1);
      return aiMatch ? { ...origStep, ...aiMatch } : origStep;
    });

    onApplyRefactoredSteps(mergedSteps);
    message.success("Script successfully refactored and updated!");
    setIsOpen(false);
    setAiResult(null);
  };

  return (
    <>
      <Button
        type="primary"
        icon={<ExperimentOutlined />}
        onClick={runAIRefactor}
        style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)', borderColor: 'transparent' }}
      >
        Auto Clean with AI
      </Button>

      <Modal
        title={
          <Space>
            <BulbOutlined style={{ color: "#7c3aed", fontSize: "20px" }} />
            <Text strong style={{ fontSize: "16px" }}>
              AI Script Copilot & Refactor
            </Text>
          </Space>
        }
        open={isOpen}
        onCancel={() => setIsOpen(false)}
        onOk={handleApply}
        okText="Apply Optimizations"
        okButtonProps={{ disabled: loading || !aiResult }}
        width={650}
      >
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <Spin size="large" />
            <Title level={5} style={{ marginTop: 16 }}>
              Optimizing XPaths & Step Flow...
            </Title>
            <Text type="secondary">
              Sanitizing steps to avoid payload overflow...
            </Text>
          </div>
        ) : aiResult ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <Text strong style={{ display: "block", marginBottom: 8 }}>
                ✅ Auto Fixes Prepared:
              </Text>
              <div style={{ background: "rgba(0,0,0,0.03)", padding: 12, borderRadius: 8 }}>
                {aiResult.changesMadeSummary?.map((item, index) => (
                  <div key={index} style={{ marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
                    <CheckCircleOutlined style={{ color: "#52c41a" }} />
                    <Text style={{ fontSize: 13 }}>{item}</Text>
                  </div>
                ))}
              </div>
            </div>

            {aiResult.userSuggestions && aiResult.userSuggestions.length > 0 && (
              <div>
                <Text strong style={{ display: "block", marginBottom: 8 }}>
                  ❓ Additional Optional Actions:
                </Text>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {aiResult.userSuggestions.map((opt) => (
                    <Checkbox
                      key={opt.id}
                      onChange={(e) => {
                        if (e.target.checked) setSelectedOptions([...selectedOptions, opt.id]);
                        else setSelectedOptions(selectedOptions.filter(id => id !== opt.id));
                      }}
                    >
                      {opt.question}
                    </Checkbox>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </Modal>
    </>
  );
};