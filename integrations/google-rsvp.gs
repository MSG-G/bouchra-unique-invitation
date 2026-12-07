function doPost(event) {
  const reply = (success) =>
    ContentService.createTextOutput(JSON.stringify({ success }))
      .setMimeType(ContentService.MimeType.JSON);

  try {
    const input = JSON.parse(event.postData.contents);
    const settings = PropertiesService.getScriptProperties();
    const key = settings.getProperty("SHARED_KEY");
    if (!key || input.key !== key) return reply(false);

    const name = typeof input.name === "string" ? input.name.trim() : "";
    if (
      name.length < 3 || name.length > 120 ||
      !Array.isArray(input.dates) || input.dates.length < 1 || input.dates.length > 4 ||
      !input.dates.every((date) => /^2026-12-(16|17|18|19)$/.test(date)) ||
      !Number.isInteger(input.companions) || input.companions < 0 || input.companions > 10
    ) return reply(false);

    const form = FormApp.openById(settings.getProperty("FORM_ID"));
    const nameQuestion = form.getItemById(Number(settings.getProperty("NAME_ITEM_ID")));
    const nameItem = nameQuestion.getType() === FormApp.ItemType.PARAGRAPH_TEXT
      ? nameQuestion.asParagraphTextItem()
      : nameQuestion.asTextItem();
    const datesItem = form.getItemById(Number(settings.getProperty("DATES_ITEM_ID"))).asCheckboxItem();
    const companionsQuestion = form.getItemById(Number(settings.getProperty("COMPANIONS_ITEM_ID")));
    const companionsItem = companionsQuestion.getType() === FormApp.ItemType.LIST
      ? companionsQuestion.asListItem()
      : companionsQuestion.asMultipleChoiceItem();
    const dateChoices = datesItem.getChoices().map((choice) => choice.getValue());
    const dates = [...new Set(input.dates)].map((date) => {
      const day = date.slice(-2);
      return dateChoices.find((label) => label.trim() === date || new RegExp("\\b" + day + "\\s+décembre", "iu").test(label));
    });
    const companions = companionsItem.getChoices().map((choice) => choice.getValue()).find((label) => {
      const value = label.trim().toLowerCase();
      return value === String(input.companions) ||
        value === input.companions + " personne" ||
        value === input.companions + " personnes" ||
        (input.companions === 0 && /\bseul\b/u.test(value));
    });
    if (dates.some((date) => date === undefined) || companions === undefined) return reply(false);

    form.createResponse()
      .withItemResponse(nameItem.createResponse(name))
      .withItemResponse(datesItem.createResponse(dates))
      .withItemResponse(companionsItem.createResponse(companions))
      .submit();
    return reply(true);
  } catch (error) {
    return reply(false);
  }
}
