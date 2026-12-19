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
        features: ['properties.font-variant'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant: diagonal-fractions;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.font-variant.diagonal-fractions',
        '"diagonal-fractions" value specified as font-variant',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant',
      ),
    },
  ],
});
