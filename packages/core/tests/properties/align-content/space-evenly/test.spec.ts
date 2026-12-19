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
        features: ['properties.align-content'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          align-content: space-evenly;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.align-content.space-evenly',
        '"space-evenly" value specified as align-content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content',
      ),
    },
  ],
});
