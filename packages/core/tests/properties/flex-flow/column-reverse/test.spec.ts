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
        features: ['properties.flex-flow'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-flow: column-reverse;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.flex-flow.column-reverse',
        '"column-reverse" value specified as flex-flow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow',
      ),
    },
  ],
});
