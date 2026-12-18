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
        features: ['properties.interest-delay-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          interest-delay-start: normal;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.interest-delay-start.normal',
        '"normal" value specified as interest-delay-start',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay-start',
      ),
    },
  ],
});
