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
        features: ['properties.justify-content'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          justify-content: flow-start;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.justify-content.flow-start',
        '"flow-start" value specified as justify-content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content',
      ),
    },
  ],
});
