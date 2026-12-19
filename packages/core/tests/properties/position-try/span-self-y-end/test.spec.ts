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
          position-try: span-self-y-end;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.position-try.span-self-y-end',
        '"span-self-y-end" value specified as position-try',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try',
      ),
    },
  ],
});
