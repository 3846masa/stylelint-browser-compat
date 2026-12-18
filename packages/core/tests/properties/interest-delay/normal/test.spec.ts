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
        features: ['properties.interest-delay'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          interest-delay: normal;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.interest-delay.normal',
        '"normal" value specified as interest-delay',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay',
      ),
    },
  ],
});
