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
        features: ['properties.text-decoration-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-style: solid;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.text-decoration-style.solid',
        '"solid" value specified as text-decoration-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style',
      ),
    },
  ],
});
