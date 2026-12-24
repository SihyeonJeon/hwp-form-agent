// One tool that always fails with its own message.
export default pi => pi.registerTool({
  name: 'fill_cell', label: 'fill_cell', description: 'Write to a table cell', parameters: { type: 'object', properties: { row: { type: 'integer' } }, required: ['row'] },
  async execute(_id, { row }) { throw new Error(`Row ${row} is outside the table`); },
});
