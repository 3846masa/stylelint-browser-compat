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
        #id { corner-shape: bevel; }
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
        #id { corner-shape: bevel; }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'types.corner-shape-value.bevel',
        '"bevel" corner shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/corner-shape-value',
      ),
    },
    {
      code: stripIndent`
        #id { corner-shape: bevel; }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'properties.corner-shape.bevel',
        '"bevel" value specified as corner-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape',
      ),
    },
    {
      code: stripIndent`
        #id { corner-shape: bevel; }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'types.corner-shape-value',
        'corner shape value',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/corner-shape-value',
      ),
    },
  ],
});
