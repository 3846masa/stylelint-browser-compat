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
        features: ['properties.flex'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          flex: fit-content;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.flex.fit-content',
        '"fit-content" value specified as flex',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex',
      ),
    },
  ],
});
