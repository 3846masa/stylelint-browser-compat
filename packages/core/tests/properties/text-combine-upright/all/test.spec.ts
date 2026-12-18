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
        features: ['properties.text-combine-upright'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-combine-upright: all;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.text-combine-upright.all',
        '"all" value specified as text-combine-upright',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-combine-upright',
      ),
    },
  ],
});
