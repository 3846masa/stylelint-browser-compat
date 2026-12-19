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
        features: ['properties', 'properties.text-decoration'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration: underline red 2px;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.text-decoration.includes_color-and-style',
        'color and style included in text-decoration',
        'Edge 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-decoration: underline red 2px;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.text-decoration.includes_thickness',
        'thickness included in text-decoration',
        'Edge 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration',
      ),
    },
  ],
});
