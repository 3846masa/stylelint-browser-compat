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
        features: ['properties.border-inline-start-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-start-color: transparent;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 41,
      message: messages.rejected(
        'properties.border-inline-start-color.transparent',
        '"transparent" value specified as border-inline-start-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-color',
      ),
    },
  ],
});
