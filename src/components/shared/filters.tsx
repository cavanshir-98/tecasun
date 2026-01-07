import React from "react";
import { Title } from "./title";
import { FilterCheckbox } from "./filter-checkbox";
import { Input } from "../ui/input";
import { RangeSlider } from "./range-slider";
import { CheckboxFiltersGroup } from "./checkbox-filters-group";

interface HeaderProps {
  className?: string;
}

export const Filter: React.FC<HeaderProps> = ({ className }) => {
  return (
    <div className={className}>
      <Title text="фильтрация" size="sm" className="mb-5 font-bold" />

      <div className="flex flex-col gap-4">
        <FilterCheckbox text="Моно собирать" value="1" />
        <FilterCheckbox text="Новинки" value="2" />
      </div>

      {/* Фильтр цен */}
      <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
        <p className="font-bold mb-3">Цена от и до:</p>
        <div className="flex gap-3 mb-5">
          <Input
            type="number"
            placeholder="0"
            min={0}
            max={1000}
            defaultValue={0}
            // value={String(filters.prices.priceFrom)}
            // onChange={(e) => filters.setPrices('priceFrom', Number(e.target.value))}
          />
          <Input
            type="number"
            min={100}
            max={1000}
            placeholder="1000"
            // value={String(filters.prices.priceTo)}
            // onChange={(e) => filters.setPrices('priceTo', Number(e.target.value))}
          />
        </div>

        <RangeSlider
          min={0}
          max={1000}
          step={10}
          value={[0, 1000]}
          //   onValueChange={updatePrices}
        />
      </div>
      <CheckboxFiltersGroup
        title={"Категории"}
        items={[
          { text: "Сыр", value: "1" },
          { text: "Тесто", value: "2" },
          { text: "Томатный соус", value: "3" },
          { text: "Пепперони", value: "4" },
          { text: "Грибы", value: "5" },
          { text: "Оливки", value: "6" },
          { text: "Болгарский перец", value: "7" },
          { text: "Помидоры", value: "8" },
          { text: "Базилик", value: "9" },
          { text: "Лук", value: "10" },
          { text: "Курица", value: "11" },
          { text: "Бекон", value: "12" },
          { text: "Ананас", value: "13" },
          { text: "Моцарелла", value: "14" },
          { text: "Пармезан", value: "15" },
        ]}
        className="mt-5"
        limit={6}
        defaultItems={[
          { text: "Сыр", value: "1" },
          { text: "Тесто", value: "2" },
          { text: "Томатный соус", value: "3" },
          { text: "Пепперони", value: "4" },
          { text: "Грибы", value: "5" },
          { text: "Оливки", value: "6" },
          { text: "Болгарский перец", value: "7" },
          { text: "Помидоры", value: "8" },
          { text: "Базилик", value: "9" },
          { text: "Лук", value: "10" },
          { text: "Курица", value: "11" },
          { text: "Бекон", value: "12" },
          { text: "Ананас", value: "13" },
          { text: "Моцарелла", value: "14" },
          { text: "Пармезан", value: "15" },
        ]}
      />
    </div>
  );
};

export default Filter;
