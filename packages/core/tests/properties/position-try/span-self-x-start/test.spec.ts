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
        features: ['properties.position-try'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          position-try: span-self-x-start;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.position-try.span-self-x-start',
        '"span-self-x-start" value specified as position-try',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try',
      ),
    },
  ],
});
