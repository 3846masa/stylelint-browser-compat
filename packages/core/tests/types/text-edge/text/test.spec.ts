/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.text-edge'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { text-box-edge: text; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 20,
      message: messages.rejected(
        'properties.text-box-edge',
        '"text-box-edge" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box-edge',
      ),
    },
    {
      code: stripIndent`
        #id { text-box-edge: text; }
      `,
      line: 1,
      column: 22,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'types.text-edge.text',
        '"text" text edge',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/text-edge',
      ),
    },
    {
      code: stripIndent`
        #id { text-box-edge: text; }
      `,
      line: 1,
      column: 22,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'properties.text-box-edge.text',
        '"text" value specified as text-box-edge',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box-edge',
      ),
    },
  ],
});
