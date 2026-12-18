/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { corner-shape: superellipse(2); }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'properties.corner-shape',
        '"corner-shape" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape',
      ),
    },
    {
      code: stripIndent`
        #id { corner-shape: superellipse(2); }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 36,
      message: messages.rejected(
        'types.corner-shape-value.superellipse',
        '"superellipse" corner shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/corner-shape-value',
      ),
    },
    {
      code: stripIndent`
        #id { corner-shape: superellipse(2); }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 36,
      message: messages.rejected(
        'types.superellipse',
        '"superellipse()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/superellipse',
      ),
    },
    {
      code: stripIndent`
        #id { corner-shape: superellipse(2); }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 36,
      message: messages.rejected(
        'types.corner-shape-value',
        'corner shape value',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/corner-shape-value',
      ),
    },
  ],
});
