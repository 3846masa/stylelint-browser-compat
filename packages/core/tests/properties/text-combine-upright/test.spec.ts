/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-combine-upright: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.text-combine-upright',
        '"text-combine-upright" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-combine-upright',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-combine-upright: none;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.text-combine-upright.none',
        '"none" value specified as text-combine-upright',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-combine-upright',
      ),
    },
  ],
});
