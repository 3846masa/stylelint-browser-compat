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
        features: ['properties.border-inline-start-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-start-style: double;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.border-inline-start-style.double',
        '"double" value specified as border-inline-start-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-style',
      ),
    },
  ],
});
