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
        features: ['properties.outline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          outline: transparent;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.outline.transparent',
        '"transparent" value specified as outline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline',
      ),
    },
  ],
});
