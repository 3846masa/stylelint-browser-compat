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
        features: ['properties.text-decoration-inset'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-inset: auto;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.text-decoration-inset.auto',
        '"auto" value specified as text-decoration-inset',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-inset',
      ),
    },
  ],
});
