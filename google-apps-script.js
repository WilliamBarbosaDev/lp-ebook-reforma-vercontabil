/**
 * Google Apps Script — Captura de Leads B2B (VerContábil)
 *
 * Como usar:
 * 1. Crie uma planilha no Google Sheets (ex.: "Leads E-book Reforma Tributária 2027").
 * 2. No menu superior, clique em: Extensões > Apps Script.
 * 3. Apague o código existente, cole todo este arquivo e salve (Ctrl+S).
 * 4. Clique em: Implantar > Nova implantação.
 * 5. Em "Selecionar tipo", escolha "App da Web".
 * 6. Em "Executar como", deixe "Eu".
 * 7. Em "Quem pode acessar", selecione "Qualquer pessoa".
 * 8. Clique em "Implantar", autorize as permissões e copie a "URL do app da Web".
 * 9. Cole essa URL na constante GOOGLE_SHEETS_WEBAPP_URL no arquivo index.html.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.openById('1uVZSBZ-581Y06wGI8G73JVduwjg_CRGxZRAFhDLESHM').getSheets()[0];

    // Cria o cabeçalho automaticamente se a planilha estiver vazia
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Data/Hora',
        'Nome completo',
        'E-mail corporativo',
        'WhatsApp',
        'Regime Tributário',
        'Principal Público',
        'Origem'
      ]);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var data = JSON.parse(e.postData.contents || '{}');
    var agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');

    sheet.appendRow([
      agora,
      data.nome || '',
      data.email || '',
      data.whatsapp || '',
      data.regime || '',
      data.publico || '',
      data.origem || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
