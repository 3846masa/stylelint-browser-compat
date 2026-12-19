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
        features: ['properties.justify-self'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          justify-self: flex-start;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.justify-self.flex-start',
        '"flex-start" value specified as justify-self',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-self',
      ),
    },
  ],
});
