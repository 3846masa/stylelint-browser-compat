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
        features: ['types.corner-shape-value'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { corner-shape: squircle; }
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
        #id { corner-shape: squircle; }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 29,
      message: messages.rejected(
        'types.corner-shape-value.squircle',
        '"squircle" corner shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/corner-shape-value',
      ),
    },
    {
      code: stripIndent`
        #id { corner-shape: squircle; }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 29,
      message: messages.rejected(
        'properties.corner-shape.squircle',
        '"squircle" value specified as corner-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape',
      ),
    },
  ],
});
