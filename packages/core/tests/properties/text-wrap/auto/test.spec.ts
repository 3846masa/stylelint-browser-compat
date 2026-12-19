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
        features: ['properties.text-wrap'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap: auto;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.text-wrap.auto',
        '"auto" value specified as text-wrap',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap',
      ),
    },
  ],
});
