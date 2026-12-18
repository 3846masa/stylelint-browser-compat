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
        features: ['properties.gap'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          gap: normal;
        }
      `,
      line: 2,
      column: 8,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.gap.normal',
        '"normal" value specified as gap',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap',
      ),
    },
  ],
});
