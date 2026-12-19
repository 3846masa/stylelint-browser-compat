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
        features: ['properties.interest-delay-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          interest-delay-end: normal;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.interest-delay-end.normal',
        '"normal" value specified as interest-delay-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interest-delay-end',
      ),
    },
  ],
});
