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
        features: ['properties.border-inline-end-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-end-color: transparent;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'properties.border-inline-end-color.transparent',
        '"transparent" value specified as border-inline-end-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-color',
      ),
    },
  ],
});
