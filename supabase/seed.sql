insert into public.reference_content (
  id, category, position,
  title_en, title_zh_cn, title_zh_tw,
  summary_en, summary_zh_cn, summary_zh_tw,
  details
) values
(
  'social-currency', 'principle', 1,
  'Social Currency', '社交货币', '社交貨幣',
  'People share things that make them look informed, distinctive, or connected to a valued group.',
  '人们愿意分享能体现自己见识、品味或圈层认同的内容。',
  '人們願意分享能體現自己見識、品味或圈層認同的內容。',
  '{"prompt":{"en":"What useful, surprising, or identity-signaling detail would someone be proud to pass along?","zh-CN":"哪条有用、意外或能体现身份认同的信息，会让读者愿意主动转发？","zh-TW":"哪個有用、意外或能體現身分認同的資訊，會讓讀者願意主動轉發？"}}'::jsonb
),
(
  'triggers', 'principle', 2,
  'Triggers', '诱因触发', '誘因觸發',
  'Connect an idea to recurring situations or cues so people naturally remember it in daily life.',
  '把观点连接到高频日常场景，让人们在遇到相关线索时自然想起它。',
  '把觀點連結到高頻日常場景，讓人們在遇到相關線索時自然想起它。',
  '{"prompt":{"en":"Which recurring moment, object, or routine can cue this idea?","zh-CN":"哪个反复出现的时刻、物件或习惯可以触发这个观点？","zh-TW":"哪個反覆出現的時刻、物件或習慣可以觸發這個觀點？"}}'::jsonb
),
(
  'emotion', 'principle', 3,
  'Emotion', '情绪唤醒', '情緒喚起',
  'High-arousal emotions can motivate sharing when the message gives readers a clear reason to react.',
  '能引发明确反应的高唤醒情绪，往往更容易推动分享；表达应服务于真实信息，而非煽动。',
  '能引發明確反應的高喚起情緒，往往更容易推動分享；表達應服務於真實資訊，而非煽動。',
  '{"prompt":{"en":"What genuine feeling should the audience take away, and what evidence supports it?","zh-CN":"希望读者产生什么真实感受？内容依据是什么？","zh-TW":"希望讀者產生什麼真實感受？內容依據是什麼？"}}'::jsonb
),
(
  'public', 'principle', 4,
  'Public', '公开可见', '公開可見',
  'Visible behaviors and recognizable signals make ideas easier to observe, imitate, and discuss.',
  '让行为或使用方式更容易被看见，能降低模仿门槛并增加讨论机会。',
  '讓行為或使用方式更容易被看見，能降低模仿門檻並增加討論機會。',
  '{"prompt":{"en":"Can another person recognize or reproduce the behavior without extra explanation?","zh-CN":"旁人是否能不依赖额外说明就看见并模仿这个行为？","zh-TW":"旁人是否能不依賴額外說明就看見並模仿這個行為？"}}'::jsonb
),
(
  'practical-value', 'principle', 5,
  'Practical Value', '实用价值', '實用價值',
  'Specific, credible advice gives people a concrete benefit worth saving or sending to someone else.',
  '具体可信、可以立即使用的建议，能提供值得收藏或转发给他人的实际价值。',
  '具體可信、可以立即使用的建議，能提供值得收藏或轉發給他人的實際價值。',
  '{"prompt":{"en":"What can the reader do next, and what detail makes the advice actionable?","zh-CN":"读者接下来能做什么？哪些细节让建议可以照着执行？","zh-TW":"讀者接下來能做什麼？哪些細節讓建議可以照著執行？"}}'::jsonb
),
(
  'stories', 'principle', 6,
  'Stories', '故事叙事', '故事敘事',
  'A concrete narrative packages an idea in a memorable sequence people can retell.',
  '具体的情境、行动与结果能把观点装进容易记忆和复述的叙事中。',
  '具體的情境、行動與結果能把觀點裝進容易記憶和複述的敘事中。',
  '{"prompt":{"en":"What happened, what changed, and how does the story carry the point?","zh-CN":"发生了什么、有什么变化？故事如何自然承载观点？","zh-TW":"發生了什麼、有什麼變化？故事如何自然承載觀點？"}}'::jsonb
),
(
  'xhs', 'platform', 1,
  'Xiaohongshu', '小红书', '小紅書',
  'First-person experience, clear structure, useful details, and save-worthy checklists.',
  '以第一人称实测、清晰分点和可执行细节建立可信度，适合清单、经验总结与收藏型内容。',
  '以第一人稱實測、清晰分點和可執行細節建立可信度，適合清單、經驗總結與收藏型內容。',
  '{"format":{"en":"Specific outcome or pain point in the title; 3–5 useful points in the body.","zh-CN":"标题点出具体结果或痛点；正文用 3–5 条步骤、参数或避坑细节展开。","zh-TW":"標題點出具體結果或痛點；正文用 3–5 條步驟、參數或避坑細節展開。"}}'::jsonb
),
(
  'douyin', 'platform', 2,
  'Douyin', '抖音', '抖音',
  'Short spoken sentences, an immediate opening hook, frequent turns, and a direct interaction cue.',
  '用短句口播和前两秒钩子快速进入重点，持续推进信息，并在结尾设置明确互动。',
  '用短句口播和前兩秒鉤子快速進入重點，持續推進資訊，並在結尾設置明確互動。',
  '{"format":{"en":"Open with a question, contrast, or result; move one idea at a time; close with a relevant CTA.","zh-CN":"开头用提问、反差或结论；每段推进一个信息点；结尾给出相关互动引导。","zh-TW":"開頭用提問、反差或結論；每段推進一個資訊點；結尾給出相關互動引導。"}}'::jsonb
),
(
  'x', 'platform', 3,
  'X', 'X', 'X',
  'A concise point of view, evidence or context, and a clear invitation to respond or continue a thread.',
  '先给鲜明观点，再补证据或背景；保持紧凑，可通过串文递进并邀请讨论。',
  '先給鮮明觀點，再補證據或背景；保持緊湊，可透過串文遞進並邀請討論。',
  '{"format":{"en":"Lead with the claim; add a concrete reason or example; end with a useful question.","zh-CN":"首句提出观点，随后补充理由或例子，最后用有信息量的问题引出讨论。","zh-TW":"首句提出觀點，隨後補充理由或例子，最後用有資訊量的問題引出討論。"}}'::jsonb
),
(
  'instagram', 'platform', 4,
  'Instagram', 'Instagram', 'Instagram',
  'A strong visual cover paired with a compact caption, a coherent carousel, or a specific save/share prompt.',
  '用统一视觉封面建立识别度，正文围绕一个主题展开，并提供明确的收藏或分享理由。',
  '用統一視覺封面建立辨識度，正文圍繞一個主題展開，並提供明確的收藏或分享理由。',
  '{"format":{"en":"Design a clear cover; keep the caption focused; use a purposeful save or share prompt.","zh-CN":"封面突出一个核心信息；说明文字聚焦主题；收藏或分享引导应与内容相关。","zh-TW":"封面突出一個核心資訊；說明文字聚焦主題；收藏或分享引導應與內容相關。"}}'::jsonb
),
(
  'facebook', 'platform', 5,
  'Facebook', 'Facebook', 'Facebook',
  'A relatable community or personal story with enough context to invite thoughtful discussion.',
  '用具备背景的个人经历或社区话题建立共鸣，给出讨论空间而不是空泛诱导互动。',
  '用具備背景的個人經歷或社群話題建立共鳴，保留討論空間，而非空泛誘導互動。',
  '{"format":{"en":"Set the scene, explain the human stakes, and ask an open question grounded in the story.","zh-CN":"交代具体情境与人物处境，再用贴合故事的开放问题邀请交流。","zh-TW":"交代具體情境與人物處境，再用貼合故事的開放問題邀請交流。"}}'::jsonb
)
on conflict (id) do update set
  category = excluded.category,
  position = excluded.position,
  title_en = excluded.title_en,
  title_zh_cn = excluded.title_zh_cn,
  title_zh_tw = excluded.title_zh_tw,
  summary_en = excluded.summary_en,
  summary_zh_cn = excluded.summary_zh_cn,
  summary_zh_tw = excluded.summary_zh_tw,
  details = excluded.details,
  updated_at = now();
